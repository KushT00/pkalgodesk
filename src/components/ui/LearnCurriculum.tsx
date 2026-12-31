import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PATHS = [
  { num: '01', name: 'Options 101', lessons: 3, desc: 'Calls & puts, moneyness, intrinsic vs time value, lot sizes & 2026 expiries.', terms: ['short-straddle', 'iron-condor', 'expected-move'] },
  { num: '02', name: 'The Greeks', lessons: 2, desc: 'Delta, gamma, theta, vega & rho with live interactive curves.', terms: ['gamma', 'theta', 'vega'] },
  { num: '03', name: 'Volatility', lessons: 3, desc: 'IV, IVR & IVP, expected move, straddles, skew, RR25, vanna & charm.', terms: ['implied-volatility', 'iv-rank', 'iv-percentile', 'volatility-risk-premium', 'vanna-and-charm'] },
  { num: '04', name: 'Strategies', lessons: 2, desc: 'Spreads, straddles, iron condors, POP, Monte-Carlo P50 & expected value.', terms: ['iron-condor', 'short-straddle', 'black-76-model'] },
  { num: '05', name: 'Risk & Costs', lessons: 3, desc: 'Dated STT charges, exercise STT trap, SPAN, exposure, ELM & SEBI reality.', terms: ['exercise-stt', 'span-and-elm-margin', 'mwpl-and-fno-ban'] },
  { num: '06', name: 'OI, PCR & Max Pain', lessons: 2, desc: 'OI buildup quadrants, futures basis, rollover, PCR & max pain magnets.', terms: ['oi-buildup', 'pcr-ratio', 'max-pain', 'futures-basis'] },
  { num: '07', name: 'GEX for India', lessons: 1, desc: 'Gamma exposure on NSE: call/put walls, gamma flip & pinning regimes.', terms: ['gamma-exposure-gex', 'call-wall-put-wall', 'gamma-flip'] },
];

export default function LearnCurriculum() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="space-y-3">
      {PATHS.map((p, i) => {
        const open = openIdx === i;
        return (
          <div key={p.num} className="pk-card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIdx(open ? -1 : i)}
              className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 border-0 cursor-pointer text-left bg-transparent"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="font-mono text-[12px] font-bold px-2.5 py-1 rounded-[8px] shrink-0" style={{ background: open ? 'var(--accent-wash)' : 'var(--neutral-wash)', color: open ? 'var(--accent-ink)' : 'var(--fg-3)' }}>
                  {p.num}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-[17.5px] font-bold m-0" style={{ color: 'var(--fg)' }}>{p.name}</h2>
                    <span className="pk-badge pk-badge--muted !h-[20px] !text-[10px]">{p.lessons} lessons</span>
                  </div>
                  <p className="text-[13px] m-0 mt-0.5 truncate" style={{ color: 'var(--fg-2)' }}>{p.desc}</p>
                </div>
              </div>
              <ChevronDown
                size={18}
                className="shrink-0 transition-transform duration-200"
                style={{ color: 'var(--fg-3)', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>

            {open && (
              <div className="px-5 sm:px-6 pb-5 pt-2 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderColor: 'var(--hair-soft)', background: 'var(--surface)' }}>
                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.09em]" style={{ color: 'var(--fg-3)' }}>
                    Linked Glossary Definitions
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.terms.map((slug) => (
                      <a key={slug} href={`/learn/glossary/${slug}`} className="pk-badge pk-badge--accent no-underline !h-[24px] !px-2.5 capitalize">
                        {slug.replace(/-/g, ' ')} →
                      </a>
                    ))}
                  </div>
                </div>
                <a href="/options-terminal" className="text-[12px] font-semibold no-underline shrink-0" style={{ color: 'var(--accent-ink)' }}>
                  Interactive lab in Terminal →
                </a>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
