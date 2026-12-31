import { useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

const CHAPTERS = [
  { label: 'Dashboard', slug: 'dashboard', t: 0 },
  { label: 'Option Chain', slug: 'option-chain', t: 3.4 },
  { label: 'OI Analysis', slug: 'oi-analysis', t: 6.9 },
  { label: 'GEX', slug: 'gex', t: 10.2 },
  { label: 'Volatility', slug: 'volatility', t: 13.7 },
  { label: 'Builder', slug: 'strategy-builder', t: 17.2 },
  { label: 'Backtester', slug: 'backtest', t: 20.8 },
  { label: '1Cliq Trade', slug: 'one-cliq', t: 24.4 },
];

export default function AppWalkthroughPlayer() {
  const vidRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);

  const jumpTo = (idx: number, sec: number) => {
    setActive(idx);
    const v = vidRef.current;
    if (!v) return;
    try {
      v.currentTime = Math.min(sec, Math.max(0, (v.duration || 28) - 0.5));
      v.play().catch(() => {});
    } catch {}
  };

  return (
    <div
      className="pk-glass-card overflow-hidden p-2 space-y-2.5"
      style={{ borderRadius: '22px' }}
    >
      <div className="px-2 pt-1 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: 'var(--fg-2)' }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
          Live App Capture · Walkthrough
        </div>
        <span className="font-mono text-[9.5px]" style={{ color: 'var(--fg-3)' }}>
          {CHAPTERS[active].label} · 1280×720
        </span>
      </div>

      <div className="relative rounded-[16px] overflow-hidden bg-[#141414] aspect-[16/9]">
        <video
          ref={vidRef}
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/shots/routes/dark/option-chain.webp"
          className="h-full w-full object-cover object-top block"
        >
          <source src="/assets/ot-app-walkthrough.webm" type="video/webm" />
        </video>
      </div>

      {/* Chapter Scrub Pills */}
      <div className="px-1.5 pb-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => jumpTo(i, c.t)}
              className="inline-flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[9.5px] font-semibold border-0 cursor-pointer transition-colors"
              style={
                active === i
                  ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                  : { background: 'var(--neutral-wash)', color: 'var(--fg-2)' }
              }
            >
              {active === i && <Play size={8} fill="currentColor" />}
              {c.label}
            </button>
          ))}
        </div>

        <a
          href={`/options-terminal/routes/${CHAPTERS[active].slug}`}
          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold no-underline px-2 shrink-0"
          style={{ color: 'var(--accent-ink)' }}
        >
          Open guide <ArrowUpRight size={11} />
        </a>
      </div>
    </div>
  );
}
