import { useEffect, useMemo, useRef, useState } from 'react';

interface DayRow {
  date: string;
  pretty_date: string;
  pnl: number;
  cumulative: number;
  trades_count: number;
  status: 'WIN' | 'LOSS' | 'FLAT';
}

interface PerfPayload {
  user_name: string;
  capital_budget: number;
  exported_at_display: string;
  total_net_pnl: number;
  total_days_count: number;
  win_days_count: number;
  loss_days_count: number;
  flat_days_count: number;
  win_rate: number;
  longest_streak: { days: number; display: string };
  most_profitable_day: { date: string; pnl: number };
  most_unprofitable_day: { date: string; pnl: number };
  max_drawdown: { amount: number; peak_date: string; trough_date: string };
  history: DayRow[];
  latency?: {
    total_orders?: number;
    avg_ms?: number;
    fast_orders_pct?: number;
    success_rate?: number;
    fast_orders?: number;
  };
}

function fmtINR(val: number, sign = false) {
  const abs = Math.abs(val || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (val < 0) return `−₹${abs}`;
  if (sign && val > 0) return `+₹${abs}`;
  return `₹${abs}`;
}

export default function PerformanceDashboard() {
  const [data, setData] = useState<PerfPayload | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'WIN' | 'LOSS' | 'FLAT'>('ALL');
  const [chartMode, setChartMode] = useState<'equity' | 'drawdown'>('equity');
  const [themeTick, setThemeTick] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    fetch('/data/performance.json')
      .then((r) => r.json())
      .then((d: PerfPayload) => setData(d))
      .catch(() => {});

    const onTheme = () => setThemeTick((v) => v + 1);
    window.addEventListener('pk-theme-change', onTheme);
    return () => window.removeEventListener('pk-theme-change', onTheme);
  }, []);

  useEffect(() => {
    if (!data || !canvasRef.current) return;
    let chart: import('chart.js').Chart | null = null;
    let cancelled = false;

    (async () => {
      const { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip } =
        await import('chart.js');
      Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);
      if (cancelled || !canvasRef.current) return;

      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue('--accent').trim() || '#E85D22';
      const dn = styles.getPropertyValue('--dn').trim() || '#EC7F7B';
      const grid = styles.getPropertyValue('--chart-grid').trim() || 'rgba(255,255,255,0.06)';
      const axis = styles.getPropertyValue('--chart-axis').trim() || '#9E9C96';
      const isLight = document.documentElement.classList.contains('light');
      const isCvd = document.documentElement.getAttribute('data-palette') === 'cvd';

      const sorted = [...data.history].sort((a, b) => a.date.localeCompare(b.date));
      let runningPeak = 0;
      const drawdownSeries = sorted.map((d) => {
        runningPeak = Math.max(runningPeak, d.cumulative);
        return Math.min(0, d.cumulative - runningPeak);
      });

      const strokeCol = chartMode === 'equity' ? accent : dn;
      const ctx = canvasRef.current.getContext('2d')!;
      const grad = ctx.createLinearGradient(0, 0, 0, 260);
      if (chartMode === 'equity') {
        grad.addColorStop(0, isLight ? 'rgba(232,93,34,0.24)' : 'rgba(232,93,34,0.32)');
        grad.addColorStop(1, 'rgba(232,93,34,0.0)');
      } else {
        grad.addColorStop(0, isCvd ? 'rgba(245,152,71,0.0)' : 'rgba(200,75,75,0.0)');
        grad.addColorStop(1, isCvd ? 'rgba(245,152,71,0.30)' : 'rgba(200,75,75,0.30)');
      }

      chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: sorted.map((d) => d.pretty_date),
          datasets: [
            {
              label: chartMode === 'equity' ? 'Cumulative Sandbox P&L (₹)' : 'Underwater Drawdown (₹)',
              data: chartMode === 'equity' ? sorted.map((d) => d.cumulative) : drawdownSeries,
              borderColor: strokeCol,
              backgroundColor: grad,
              fill: chartMode === 'equity' ? 'origin' : 'start',
              borderWidth: 2.2,
              tension: 0.28,
              pointRadius: 2.5,
              pointHoverRadius: 5,
              pointBackgroundColor: strokeCol,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            tooltip: {
              callbacks: {
                label: (c) => ` ${fmtINR(Number(c.parsed.y), true)}`,
              },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: axis, maxTicksLimit: 8, font: { family: 'JetBrains Mono', size: 10 } } },
            y: {
              grid: { color: grid },
              ticks: {
                color: axis,
                font: { family: 'JetBrains Mono', size: 10 },
                callback: (v) => `₹${(Number(v) / 100000).toFixed(1)}L`,
              },
            },
          },
        },
      });
    })();

    return () => {
      cancelled = true;
      chart?.destroy();
    };
  }, [data, themeTick, chartMode]);

  const rows = useMemo(() => {
    if (!data) return [];
    const sorted = [...data.history].sort((a, b) => b.date.localeCompare(a.date));
    return filter === 'ALL' ? sorted : sorted.filter((r) => r.status === filter);
  }, [data, filter]);

  if (!data) {
    return (
      <div className="pk-card p-10 text-center font-mono text-[13px]" style={{ color: 'var(--fg-3)' }}>
        Loading Paper / Sandbox EOD snapshot…
      </div>
    );
  }

  const roi = ((data.total_net_pnl / (data.capital_budget || 3000000)) * 100).toFixed(2);
  const lat = data.latency;

  return (
    <div className="space-y-6">
      {/* Honest Data Provenance Banner */}
      <div
        className="rounded-[16px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-[12.5px]"
        style={{ background: 'var(--warn-wash)', boxShadow: 'inset 0 0 0 1px var(--warn-edge)', color: 'var(--warn)' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full shrink-0" style={{ background: 'var(--warn-fill)' }} />
          <span>
            <strong>Provenance · Paper / Sandbox EOD Sync:</strong> Exported automatically from <code>sandbox.db</code> via{' '}
            <code>sync_performance.py</code> ({data.exported_at_display}). Simulated/sandbox figures are NOT audited live broker profits.
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider shrink-0">
          Capital Framework: ₹{(data.capital_budget / 100000).toFixed(0)}L
        </span>
      </div>

      {/* Hero P&L Ticket */}
      <div className="pk-ticket">
        <div className="pk-ticket__body space-y-2">
          <span className="pk-eyebrow">Net Sandbox Cumulative P&amp;L</span>
          <div className="font-mono text-[clamp(2rem,4vw,3.1rem)] font-semibold tabular leading-none tracking-[-0.03em]"
            style={{ color: data.total_net_pnl >= 0 ? 'var(--up)' : 'var(--dn)' }}>
            {fmtINR(data.total_net_pnl, true)}
          </div>
          <p className="text-[13.5px] m-0" style={{ color: 'var(--fg-2)' }}>
            Across {data.total_days_count} tracked sessions ({data.win_days_count} winning · {data.loss_days_count} losing · {data.flat_days_count} flat)
            · Model return on ₹{(data.capital_budget / 100000).toFixed(0)}L framework: <strong style={{ color: 'var(--fg)' }}>{roi}%</strong>
          </p>
        </div>
        <div className="pk-ticket__stub">
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: 'var(--fg-3)' }}>Status</span>
            <div className="flex items-center gap-2 font-mono text-[12px] font-semibold" style={{ color: 'var(--warn)' }}>
              <span>PAPER / SANDBOX</span>
            </div>
          </div>
          <div className="space-y-1 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: 'var(--fg-3)' }}>Synced Snapshot</span>
            <div className="font-mono text-[12px] tabular" style={{ color: 'var(--fg)' }}>{data.exported_at_display}</div>
          </div>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        {[
          { k: 'Win Rate Ratio', v: `${data.win_rate.toFixed(1)}%`, s: `${data.win_days_count}W / ${data.loss_days_count}L`, c: 'var(--up)' },
          { k: 'Longest Win Streak', v: `${data.longest_streak.days} days`, s: data.longest_streak.display, c: 'var(--info)' },
          { k: 'Best Session', v: fmtINR(data.most_profitable_day.pnl, true), s: data.most_profitable_day.date, c: 'var(--up)' },
          { k: 'Worst Single Day', v: fmtINR(data.most_unprofitable_day.pnl), s: data.most_unprofitable_day.date, c: 'var(--dn)' },
          { k: 'Peak-to-Trough DD', v: fmtINR(data.max_drawdown.amount), s: `${data.max_drawdown.peak_date} → ${data.max_drawdown.trough_date}`, c: 'var(--warn)' },
        ].map((item) => (
          <div key={item.k} className="pk-card p-4 space-y-1">
            <div className="text-[11.5px] font-medium" style={{ color: 'var(--fg-3)' }}>{item.k}</div>
            <div className="font-mono text-[18px] sm:text-[20px] font-semibold tabular" style={{ color: item.c }}>{item.v}</div>
            <div className="text-[11px] truncate" style={{ color: 'var(--fg-3)' }}>{item.s}</div>
          </div>
        ))}
      </div>

      {/* Equity Curve + Execution Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 pk-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="font-display text-[16px] font-bold m-0">
              {chartMode === 'equity' ? 'Cumulative Sandbox Equity Curve' : 'Underwater Drawdown Curve'}
            </h2>
            <div className="inline-flex items-center gap-1 p-0.5 rounded-full" style={{ background: 'var(--neutral-wash)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}>
              {(['equity', 'drawdown'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setChartMode(m)}
                  className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase border-0 cursor-pointer transition-colors"
                  style={
                    chartMode === m
                      ? { background: m === 'equity' ? 'var(--accent)' : 'var(--dn-fill)', color: m === 'equity' ? 'var(--on-accent)' : '#FFFFFF' }
                      : { background: 'transparent', color: 'var(--fg-2)' }
                  }
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-[260px]">
            <canvas ref={canvasRef} />
          </div>
        </div>

        <div className="lg:col-span-4 pk-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[16px] font-bold m-0">Execution Telemetry</h2>
              <span className="pk-badge pk-badge--info">Static IP</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { k: 'Tracked Orders', v: lat?.total_orders ?? '—', c: 'var(--fg)' },
                { k: 'Avg Confirm', v: lat?.avg_ms ? `${lat.avg_ms}ms` : '—', c: 'var(--accent-ink)' },
                { k: 'Fast (<150ms)', v: lat?.fast_orders ?? '—', c: 'var(--up)' },
                { k: 'Success Rate', v: lat?.success_rate ? `${lat.success_rate}%` : '—', c: 'var(--up)' },
              ].map((t) => (
                <div key={t.k} className="pk-inset p-3">
                  <div className="text-[11px]" style={{ color: 'var(--fg-3)' }}>{t.k}</div>
                  <div className="font-mono text-[18px] font-semibold tabular mt-1" style={{ color: t.c }}>{t.v}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[12px] leading-[1.55] m-0" style={{ color: 'var(--fg-3)' }}>
            End-to-end order routing timing logged locally via OpenAlgo across our dedicated static-IP tunnel. Zero API keys or private credentials leave the host.
          </p>
        </div>
      </div>

      {/* Daily Ledger */}
      <div className="pk-card overflow-hidden">
        <div className="p-5 flex flex-wrap items-center justify-between gap-3 border-b" style={{ borderColor: 'var(--hair-soft)' }}>
          <h2 className="font-display text-[16px] font-bold m-0">Daily Sandbox P&amp;L Ledger</h2>
          <div className="flex gap-1.5">
            {(['ALL', 'WIN', 'LOSS', 'FLAT'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold border-0 cursor-pointer"
                style={
                  filter === f
                    ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                    : { background: 'var(--neutral-wash)', color: 'var(--fg-2)' }
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[13px] border-collapse min-w-[540px]">
            <thead>
              <tr className="text-[10.5px] uppercase tracking-[0.07em]" style={{ color: 'var(--fg-3)', background: 'var(--surface)' }}>
                <th className="py-2.5 px-5 text-left">Date</th>
                <th className="py-2.5 px-5 text-right">Session P&amp;L</th>
                <th className="py-2.5 px-5 text-right">Cumulative</th>
                <th className="py-2.5 px-5 text-right">Orders</th>
                <th className="py-2.5 px-5 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.date} className="border-t transition-colors hover:bg-[var(--neutral-wash)]" style={{ borderColor: 'var(--hair-soft)' }}>
                  <td className="py-3 px-5 font-mono text-[12.5px]">{r.pretty_date}</td>
                  <td className="py-3 px-5 text-right font-mono tabular font-semibold"
                    style={{ color: r.pnl > 0 ? 'var(--up)' : r.pnl < 0 ? 'var(--dn)' : 'var(--fg-3)' }}>
                    {fmtINR(r.pnl, true)}
                  </td>
                  <td className="py-3 px-5 text-right font-mono tabular" style={{ color: 'var(--fg-2)' }}>
                    {fmtINR(r.cumulative, true)}
                  </td>
                  <td className="py-3 px-5 text-right font-mono tabular" style={{ color: 'var(--fg-2)' }}>{r.trades_count}</td>
                  <td className="py-3 px-5 text-right">
                    <span className={`pk-badge ${r.status === 'WIN' ? 'pk-badge--up' : r.status === 'LOSS' ? 'pk-badge--dn' : 'pk-badge--muted'}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
