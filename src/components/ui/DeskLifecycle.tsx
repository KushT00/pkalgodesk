import { useState } from 'react';
import { Activity, ShieldAlert, Cpu, BarChart3, Search } from 'lucide-react';
import { playTick } from '@/lib/sound';

const STEPS = [
  {
    num: '01',
    title: 'Observe Regime',
    tag: 'Options Terminal',
    icon: Search,
    headline: 'Read positioning before touching an order ticket.',
    desc: 'Scan live/sample Option Chain buildup quadrants (LB/SB/SC/LU), Call/Put walls, Gamma Flip, India VIX regime, and IV Rank / VRP context.',
    metrics: ['30 Analytics Routes', 'India Seller + US GEX', 'CVD Safe'],
    href: '/options-terminal/option-chain',
    cta: 'Explore Chain & GEX',
  },
  {
    num: '02',
    title: 'Stress-Test Edge',
    tag: 'Web Worker Engine',
    icon: Activity,
    headline: 'Test hypotheses net of realistic Indian F&O drag.',
    desc: 'Simulate multi-expiry payoffs with Target Date & IV Crush sliders, then run EOD backtests accounting for dated STT, GST, stamp duty & slippage.',
    metrics: ['10-Leg Payoff', 'Monte-Carlo P50', 'Dated STT Math'],
    href: '/options-terminal/options-backtester',
    cta: 'See Backtester Guide',
  },
  {
    num: '03',
    title: 'Arm Guardrails',
    tag: 'Safety-First',
    icon: ShieldAlert,
    headline: 'Default OFF and PAPER — enforce hard risk locks.',
    desc: 'Cap max daily drawdown, lots per click, and cooldown timers. Freeze-qty auto-splits orders while F6/F7 emergency panic exits remain one keystroke away.',
    metrics: ['4-Gate Arming', 'Max-Loss Lock', 'F6/F7 Panic'],
    href: '/options-terminal/one-cliq-paper-trading',
    cta: 'Inspect Safety Deck',
  },
  {
    num: '04',
    title: 'Route Locally',
    tag: 'Zero Cloud Keys',
    icon: Cpu,
    headline: 'Encrypted local vaults & dedicated static-IP tunnels.',
    desc: 'Store broker credentials locally with AES-GCM 256-bit encryption and route compliant traffic via 127.0.0.1 proxy or OpenAlgo static-IP adapters.',
    metrics: ['AES-GCM 256-bit', '41+ Broker Specs', 'Static IP'],
    href: '/custom-algos',
    cta: 'Explore Pipeline 3D',
  },
  {
    num: '05',
    title: 'Audit Honestly',
    tag: 'Provenance First',
    icon: BarChart3,
    headline: 'Separate live, paper, backtest & sample records.',
    desc: 'Track order-confirmation latency histograms, equity vs drawdown curves, and append-only session ledgers — reviewing mistakes without hindsight bias.',
    metrics: ['Latency Histograms', 'Sandbox Badge', 'EOD Ledger'],
    href: '/algo-stack/performance',
    cta: 'Open Telemetry Log',
  },
];

export default function DeskLifecycle() {
  const [idx, setIdx] = useState(0);
  const current = STEPS[idx];
  const Icon = current.icon;

  return (
    <div className="pk-card overflow-hidden">
      {/* 5-Step Segmented Header Rail */}
      <div className="grid grid-cols-2 sm:grid-cols-5 border-b" style={{ borderColor: 'var(--hair-soft)' }}>
        {STEPS.map((s, i) => {
          const on = idx === i;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => { setIdx(i); playTick(); }}
              className="px-4 py-4 text-left border-0 cursor-pointer transition-all"
              style={{
                background: on ? 'var(--accent-wash)' : 'transparent',
                boxShadow: on ? 'inset 0 -2px 0 var(--accent)' : 'none',
              }}
            >
              <div className="font-mono text-[10px] tracking-[0.1em]" style={{ color: on ? 'var(--accent-ink)' : 'var(--fg-3)' }}>
                STEP {s.num}
              </div>
              <div className="font-display text-[13.5px] font-bold mt-1" style={{ color: on ? 'var(--fg)' : 'var(--fg-2)' }}>
                {s.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Content */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-[11px] flex items-center justify-center shrink-0" style={{ background: 'var(--accent-wash)', color: 'var(--accent-ink)', boxShadow: 'inset 0 0 0 1px var(--accent-edge)' }}>
              <Icon size={17} />
            </div>
            <span className="pk-badge pk-badge--muted">{current.tag}</span>
          </div>
          <h3 className="font-display text-[clamp(1.35rem,2.4vw,1.8rem)] font-bold m-0 tracking-[-0.025em]">
            {current.headline}
          </h3>
          <p className="text-[14.5px] leading-[1.65] m-0 max-w-[600px]" style={{ color: 'var(--fg-2)' }}>
            {current.desc}
          </p>
        </div>

        <div className="lg:col-span-4 pk-inset p-5 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {current.metrics.map((m) => (
              <span key={m} className="pk-badge pk-badge--info">{m}</span>
            ))}
          </div>
          <a href={current.href} className="pk-btn-glass w-full !min-h-[40px] !text-[13px]">
            {current.cta} →
          </a>
        </div>
      </div>
    </div>
  );
}
