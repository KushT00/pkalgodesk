import { useMemo, useState } from 'react';

export interface StrategyCardItem {
  id: string;
  code: string;
  name: string;
  summary: string;
  status: string;
  branch: string;
  riskProfile: string;
  underlyings: string[];
  targetRegime: string;
}

const RISK_WIDTH: Record<string, string> = {
  Conservative: '32%',
  Moderate: '58%',
  Defined: '45%',
  Adaptive: '68%',
  Tactical: '74%',
  Elevated: '82%',
};

export default function AlgoStackFilter({ strategies }: { strategies: StrategyCardItem[] }) {
  const branches = useMemo(() => ['All', ...Array.from(new Set(strategies.map((s) => s.branch)))], [strategies]);
  const [selected, setSelected] = useState('All');

  const visible = selected === 'All' ? strategies : strategies.filter((s) => s.branch === selected);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {branches.map((b) => {
            const on = selected === b;
            const count = b === 'All' ? strategies.length : strategies.filter((s) => s.branch === b).length;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setSelected(b)}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium border-0 cursor-pointer transition-all"
                style={
                  on
                    ? { background: 'var(--accent)', color: 'var(--on-accent)', boxShadow: '0 4px 12px -4px rgba(232,93,34,0.8)' }
                    : { background: 'var(--neutral-wash)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }
                }
              >
                {b}
                <span className="font-mono text-[10px] opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px]" style={{ color: 'var(--fg-3)' }}>
          Showing {visible.length} of {strategies.length} dossiers
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((s) => {
          const barW = Object.entries(RISK_WIDTH).find(([k]) => s.riskProfile.toLowerCase().includes(k.toLowerCase()))?.[1] ?? '55%';
          return (
            <a key={s.id} href={`/algo-stack/${s.id}`} className="pk-card pk-card-interactive p-6 no-underline flex flex-col justify-between gap-5 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--accent-ink)' }}>{s.code}</span>
                  <span className={`pk-badge ${s.status === 'Sandbox Active' ? 'pk-badge--warn' : s.status === 'Backtested' ? 'pk-badge--info' : 'pk-badge--muted'}`}>
                    {s.status}
                  </span>
                </div>
                <h3 className="font-display text-[18.5px] font-bold m-0 group-hover:text-[var(--accent-ink)] transition-colors" style={{ color: 'var(--fg)' }}>
                  {s.name}
                </h3>
                <p className="text-[13.5px] leading-[1.6] m-0" style={{ color: 'var(--fg-2)' }}>{s.summary}</p>
              </div>

              <div className="space-y-3 pt-3 border-t" style={{ borderColor: 'var(--hair-soft)' }}>
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px]" style={{ color: 'var(--fg-3)' }}>
                    <span>RISK ENVELOPE</span>
                    <span>{s.riskProfile}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--neutral-wash)' }}>
                    <div className="h-full rounded-full" style={{ width: barW, background: 'linear-gradient(90deg, var(--up-fill), var(--accent))' }} />
                  </div>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono" style={{ color: 'var(--fg-3)' }}>{s.underlyings.join(' · ')}</span>
                  <span className="font-semibold" style={{ color: 'var(--accent-ink)' }}>Dossier →</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
