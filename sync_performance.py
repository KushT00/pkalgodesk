#!/usr/bin/env python3
"""
Sync realized portfolio performance and execution telemetry from
../portfolio_dashboard (and ../db) into pkalgodesk/data/performance.json
so committing and pushing updates the Vercel-deployed report.

Usage:
  python sync_performance.py            # Sync data/performance.json
  python sync_performance.py --push     # Sync, git commit, and push to origin
"""

from __future__ import annotations

import argparse
import json
import sqlite3
import subprocess
import sys
import urllib.error
import urllib.request
from datetime import date, datetime
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BASE_DIR.parent
DEFAULT_PORTFOLIO_DIR = ROOT_DIR / "portfolio_dashboard"
DEFAULT_DAILY_PNL = DEFAULT_PORTFOLIO_DIR / "daily_pnl.json"
DEFAULT_SANDBOX_DB = ROOT_DIR / "db" / "sandbox.db"
DEFAULT_LATENCY_DB = ROOT_DIR / "db" / "latency.db"
DEFAULT_OUTPUT = BASE_DIR / "public" / "data" / "performance.json"
DEFAULT_API_URL = "http://127.0.0.1:5050/api/daily-pnl"
CAPITAL_BUDGET = 3000000.0


def fmt_d(d_str: str | None) -> str:
    if not d_str:
        return ""
    try:
        return datetime.strptime(d_str, "%Y-%m-%d").strftime("%b %d, %Y")
    except ValueError:
        return d_str


def recalculate_cumulatives(history: list[dict[str, Any]]) -> list[dict[str, Any]]:
    history.sort(key=lambda x: x["date"])
    cum = 0.0
    for item in history:
        pnl = float(item.get("pnl", 0.0))
        cum += pnl
        item["pnl"] = round(pnl, 2)
        item["cumulative"] = round(cum, 2)
    return history


def sync_today_from_sandbox(history: list[dict[str, Any]], sandbox_db: Path) -> list[dict[str, Any]]:
    if not sandbox_db.exists():
        return history

    today_str = datetime.now().strftime("%Y-%m-%d")
    try:
        conn = sqlite3.connect(str(sandbox_db))
        cur = conn.cursor()
        cur.execute(
            "SELECT count(*) FROM sandbox_trades WHERE trade_timestamp LIKE ?;",
            (f"{today_str}%",),
        )
        row = cur.fetchone()
        today_trades_count = int(row[0]) if row else 0

        cur.execute(
            "SELECT COALESCE(SUM(today_realized_pnl), 0.0) FROM sandbox_positions WHERE updated_at >= ?;",
            (today_str,),
        )
        pos_row = cur.fetchone()
        today_realized_pos = float(pos_row[0] or 0.0) if pos_row else 0.0
        conn.close()
    except sqlite3.Error as exc:
        print(f"[warn] Could not read sandbox.db ({exc}); skipping sandbox sync.", file=sys.stderr)
        return history

    if today_trades_count == 0 and today_realized_pos == 0.0:
        return history

    updated = [dict(item) for item in history]
    found_today = False
    for item in updated:
        if item["date"] == today_str:
            if today_realized_pos != 0.0:
                item["pnl"] = round(today_realized_pos, 2)
            item["trades_count"] = max(int(item.get("trades_count", 0)), today_trades_count)
            found_today = True
            break

    if not found_today:
        updated.append(
            {
                "date": today_str,
                "pnl": round(today_realized_pos, 2),
                "cumulative": 0.0,
                "trades_count": today_trades_count,
            }
        )

    return recalculate_cumulatives(updated)


def generate_heatmap_matrix(history: list[dict[str, Any]]) -> list[dict[str, Any]]:
    pnl_map = {h["date"]: h for h in history}
    today = datetime.now().date()

    months: list[tuple[int, int]] = []
    cur_year, cur_month = today.year, today.month
    for i in range(11, -1, -1):
        m = cur_month - i
        y = cur_year
        while m <= 0:
            m += 12
            y -= 1
        months.append((y, m))

    month_names = [
        "JAN", "FEB", "MAR", "APR", "MAY", "JUNE",
        "JULY", "AUG", "SEPT", "OCT", "NOV", "DEC",
    ]

    result_months: list[dict[str, Any]] = []
    for y, m in months:
        first_m_date = date(y, m, 1)
        next_m_date = date(y + 1, 1, 1) if m == 12 else date(y, m + 1, 1)
        days_in_month = (next_m_date - first_m_date).days

        days: list[dict[str, Any]] = []
        for d in range(1, days_in_month + 1):
            dt = date(y, m, d)
            dt_str = dt.strftime("%Y-%m-%d")
            info = pnl_map.get(dt_str)
            if info is not None:
                pnl_val = float(info["pnl"])
                status = "win" if pnl_val > 0 else ("loss" if pnl_val < 0 else "flat")
                cumulative = info.get("cumulative")
            else:
                pnl_val = 0.0
                cumulative = None
                status = "empty" if dt > today else "flat"

            days.append(
                {
                    "date": dt_str,
                    "display_date": dt.strftime("%d %b %Y"),
                    "pnl": pnl_val,
                    "cumulative": cumulative,
                    "status": status,
                }
            )

        result_months.append(
            {
                "year": y,
                "month": m,
                "name": month_names[m - 1],
                "days": days,
            }
        )

    return result_months


def compute_metrics_from_history(raw_history: list[dict[str, Any]]) -> dict[str, Any]:
    filtered = recalculate_cumulatives([dict(item) for item in raw_history])

    total_net_pnl = sum(h["pnl"] for h in filtered)
    win_days = [h for h in filtered if h["pnl"] > 0]
    loss_days = [h for h in filtered if h["pnl"] < 0]
    flat_days = [h for h in filtered if h["pnl"] == 0]

    total_active = len(win_days) + len(loss_days)
    win_rate = round((len(win_days) / total_active * 100.0), 1) if total_active > 0 else 0.0

    max_streak = 0
    current_streak = 0
    streak_start = None
    best_streak_start = None
    best_streak_end = None

    for h in filtered:
        if h["pnl"] > 0:
            if current_streak == 0:
                streak_start = h["date"]
            current_streak += 1
            if current_streak > max_streak:
                max_streak = current_streak
                best_streak_start = streak_start
                best_streak_end = h["date"]
        elif h["pnl"] < 0:
            current_streak = 0
            streak_start = None

    streak_display = (
        f"{fmt_d(best_streak_start)} - {fmt_d(best_streak_end)}"
        if best_streak_start and best_streak_end
        else "N/A"
    )

    most_profitable = max(filtered, key=lambda x: x["pnl"]) if filtered else {"date": "", "pnl": 0.0}
    most_unprofitable = min(loss_days, key=lambda x: x["pnl"]) if loss_days else {"date": "", "pnl": 0.0}

    peak_cum = 0.0
    max_drawdown_val = 0.0
    cur_peak_date = ""
    dd_peak_date = ""
    dd_trough_date = ""
    for h in filtered:
        cum_val = float(h.get("cumulative", 0.0))
        if cum_val > peak_cum:
            peak_cum = cum_val
            cur_peak_date = h["date"]
        dd = cum_val - peak_cum
        if dd < max_drawdown_val:
            max_drawdown_val = dd
            dd_peak_date = cur_peak_date
            dd_trough_date = h["date"]

    formatted_history = []
    for h in reversed(filtered):
        dt = datetime.strptime(h["date"], "%Y-%m-%d")
        pnl = float(h["pnl"])
        formatted_history.append(
            {
                "date": h["date"],
                "display_date": dt.strftime("%d-%m-%Y"),
                "pretty_date": dt.strftime("%d %b %Y"),
                "pnl": pnl,
                "cumulative": float(h["cumulative"]),
                "trades_count": int(h.get("trades_count", 1 if pnl != 0 else 0)),
                "status": "WIN" if pnl > 0 else ("LOSS" if pnl < 0 else "FLAT"),
            }
        )

    return {
        "total_net_pnl": round(total_net_pnl, 2),
        "total_days_count": len(filtered),
        "win_days_count": len(win_days),
        "loss_days_count": len(loss_days),
        "flat_days_count": len(flat_days),
        "win_rate": win_rate,
        "longest_streak": {
            "days": max_streak,
            "display": streak_display,
            "start": best_streak_start,
            "end": best_streak_end,
        },
        "most_profitable_day": {
            "date": fmt_d(most_profitable["date"]),
            "pnl": most_profitable["pnl"],
        },
        "most_unprofitable_day": {
            "date": fmt_d(most_unprofitable["date"]) if most_unprofitable["date"] else "No Loss Days",
            "pnl": most_unprofitable["pnl"],
        },
        "max_drawdown": {
            "amount": round(max_drawdown_val, 2),
            "peak_date": fmt_d(dd_peak_date) if dd_peak_date else "",
            "trough_date": fmt_d(dd_trough_date) if dd_trough_date else "",
        },
        "history": formatted_history,
        "heatmap_matrix": generate_heatmap_matrix(filtered),
    }


def fetch_from_dashboard_api(api_url: str) -> dict[str, Any] | None:
    try:
        with urllib.request.urlopen(api_url, timeout=2.5) as resp:
            if resp.status != 200:
                return None
            payload = json.loads(resp.read().decode("utf-8"))
            if isinstance(payload, dict) and isinstance(payload.get("history"), list):
                return payload
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, ValueError):
        return None
    return None


def read_latency_telemetry(
    latency_db: Path,
    existing_telemetry: dict[str, Any] | None,
    force_latency: bool = False,
) -> dict[str, Any] | None:
    if not latency_db.exists():
        return existing_telemetry

    try:
        conn = sqlite3.connect(str(latency_db))
        row = conn.execute(
            """
            SELECT
              COUNT(*),
              COALESCE(SUM(CASE WHEN status = 'SUCCESS' THEN 1 ELSE 0 END), 0),
              COALESCE(AVG(total_latency_ms), 0.0),
              COALESCE(SUM(CASE WHEN total_latency_ms < 150 THEN 1 ELSE 0 END), 0),
              MAX(timestamp)
            FROM order_latency
            """
        ).fetchone()
        conn.close()
    except sqlite3.Error as exc:
        print(f"[warn] Could not read latency.db ({exc}); keeping existing telemetry.", file=sys.stderr)
        return existing_telemetry

    if not row or not row[0]:
        return existing_telemetry

    total_orders = int(row[0])
    success_orders = int(row[1])
    avg_latency_ms = round(float(row[2]), 2)
    fast_orders = int(row[3])
    last_order_at = str(row[4] or "")

    db_telemetry = {
        "total_orders": total_orders,
        "success_orders": success_orders,
        "success_rate_pct": round((success_orders / total_orders) * 100.0, 1),
        "avg_latency_ms": avg_latency_ms,
        "fast_orders_pct": round((fast_orders / total_orders) * 100.0, 1),
        "last_order_at": last_order_at,
    }

    if not force_latency and existing_telemetry:
        prev_total = int(existing_telemetry.get("total_orders", 0) or 0)
        prev_last = str(existing_telemetry.get("last_order_at", "") or "")
        if total_orders < prev_total and last_order_at <= prev_last:
            return existing_telemetry

    return db_telemetry


def git_commit_and_push(repo_dir: Path, rel_output: str) -> None:
    subprocess.run(["git", "-C", str(repo_dir), "add", rel_output], check=True)
    diff = subprocess.run(
        ["git", "-C", str(repo_dir), "diff", "--cached", "--quiet"],
        check=False,
    )
    if diff.returncode == 0:
        print("No changes in performance.json to commit.")
        return

    stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    msg = f"Sync performance snapshot from portfolio_dashboard ({stamp})"
    subprocess.run(["git", "-C", str(repo_dir), "commit", "-m", msg], check=True)
    subprocess.run(["git", "-C", str(repo_dir), "push"], check=True)
    print("Committed and pushed updated performance.json to origin.")


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync performance.json from portfolio_dashboard")
    parser.add_argument("--api-url", default=DEFAULT_API_URL, help="Running portfolio_dashboard /api/daily-pnl URL")
    parser.add_argument("--daily-pnl", type=Path, default=DEFAULT_DAILY_PNL, help="Path to portfolio_dashboard/daily_pnl.json")
    parser.add_argument("--sandbox-db", type=Path, default=DEFAULT_SANDBOX_DB, help="Path to db/sandbox.db")
    parser.add_argument("--latency-db", type=Path, default=DEFAULT_LATENCY_DB, help="Path to db/latency.db")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT, help="Output performance.json path")
    parser.add_argument("--offline", action="store_true", help="Skip querying running portfolio_dashboard HTTP API")
    parser.add_argument("--no-sandbox-sync", action="store_true", help="Do not merge today's trades from db/sandbox.db")
    parser.add_argument("--force-latency", action="store_true", help="Always overwrite latency_telemetry from db/latency.db")
    parser.add_argument("--push", action="store_true", help="Git commit and push data/performance.json after syncing")
    args = parser.parse_args()

    existing: dict[str, Any] = {}
    if args.output.exists():
        try:
            existing = json.loads(args.output.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            existing = {}

    metrics: dict[str, Any] | None = None
    source_label = ""
    if not args.offline:
        metrics = fetch_from_dashboard_api(args.api_url)
        if metrics is not None:
            source_label = f"live API ({args.api_url})"

    if metrics is None:
        if not args.daily_pnl.exists():
            print(f"[error] Could not find {args.daily_pnl}", file=sys.stderr)
            return 1
        pnl_data = json.loads(args.daily_pnl.read_text(encoding="utf-8"))
        history = pnl_data.get("history", [])
        if not args.no_sandbox_sync:
            history = sync_today_from_sandbox(history, args.sandbox_db)
        metrics = compute_metrics_from_history(history)
        source_label = str(args.daily_pnl)

    now = datetime.now()
    telemetry = read_latency_telemetry(
        args.latency_db,
        existing.get("latency_telemetry"),
        force_latency=args.force_latency,
    )

    output_payload: dict[str, Any] = {
        "user_name": "PK Algodesk",
        "capital_budget": float(existing.get("capital_budget", CAPITAL_BUDGET)),
        "exported_at": now.isoformat(),
        "exported_at_display": now.strftime("%d %b, %I:%M %p"),
        "total_net_pnl": metrics["total_net_pnl"],
        "total_days_count": metrics["total_days_count"],
        "win_days_count": metrics["win_days_count"],
        "loss_days_count": metrics["loss_days_count"],
        "flat_days_count": metrics["flat_days_count"],
        "win_rate": metrics["win_rate"],
        "longest_streak": metrics["longest_streak"],
        "most_profitable_day": metrics["most_profitable_day"],
        "most_unprofitable_day": metrics["most_unprofitable_day"],
        "max_drawdown": metrics["max_drawdown"],
        "history": metrics["history"],
        "heatmap_matrix": metrics["heatmap_matrix"],
    }
    if telemetry is not None:
        output_payload["latency_telemetry"] = telemetry

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(output_payload, indent=2), encoding="utf-8")

    print(f"Synced {args.output} from {source_label}")
    print(
        f"  Sessions: {output_payload['total_days_count']} | "
        f"Net P&L: {output_payload['total_net_pnl']} | "
        f"Win rate: {output_payload['win_rate']}%"
    )
    if telemetry:
        print(
            f"  Telemetry: {telemetry['total_orders']} orders | "
            f"Avg: {telemetry['avg_latency_ms']} ms | "
            f"Last order: {telemetry['last_order_at']}"
        )

    if args.push:
        rel_out = str(args.output.resolve().relative_to(BASE_DIR))
        git_commit_and_push(BASE_DIR, rel_out)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
