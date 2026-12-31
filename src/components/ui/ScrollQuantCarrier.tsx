import { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { playTick } from '@/lib/sound';

const MARKERS = [
  { pct: 0, sym: 'IV', label: 'Top' },
  { pct: 25, sym: 'Δ', label: '25%' },
  { pct: 50, sym: 'Γ', label: '50%' },
  { pct: 75, sym: 'Θ', label: '75%' },
  { pct: 100, sym: 'Ω', label: 'End' },
];

/**
 * Scroll-traveling precision quant beacon rail anchored cleanly on the right desktop margin.
 * Physically travels from the Hero band (0%) down into the Footer (100%) with live symbol morphing.
 */
export default function ScrollQuantCarrier() {
  const [pct, setPct] = useState(0);
  const [vel, setVel] = useState(0);

  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let raf = 0;

    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const p = Math.max(0, Math.min(100, (y / max) * 100));
      const now = performance.now();
      const dt = Math.max(16, now - lastT);
      const v = Math.min(1, Math.abs(y - lastY) / dt * 0.45);
      lastY = y;
      lastT = now;
      setPct(p);
      setVel(v);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeMarker =
    pct < 18 ? MARKERS[0] : pct < 40 ? MARKERS[1] : pct < 65 ? MARKERS[2] : pct < 88 ? MARKERS[3] : MARKERS[4];

  const scrollToPct = (targetPct: number) => {
    playTick();
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: (targetPct / 100) * max, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Scroll depth quant rail"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2 select-none"
    >
      <button
        type="button"
        onClick={() => scrollToPct(0)}
        title="Jump to top"
        aria-label="Scroll to top"
        className="h-6 w-6 rounded-full border-0 cursor-pointer flex items-center justify-center transition-colors hover:text-[var(--accent-ink)]"
        style={{ background: 'var(--glass-bar-bg)', backdropFilter: 'blur(12px)', color: 'var(--fg-3)', boxShadow: 'inset 0 0 0 1px var(--hair)' }}
      >
        <ArrowUp size={11} />
      </button>

      {/* Traveling Precision Rail */}
      <div
        className="relative h-[220px] w-[18px] flex justify-center py-2 rounded-full"
        style={{
          background: 'var(--glass-bar-bg)',
          backdropFilter: 'blur(12px)',
          boxShadow: 'inset 0 0 0 1px var(--hair)',
        }}
      >
        {/* Center Hairline */}
        <div className="h-full w-[1.5px] rounded-full relative" style={{ background: 'var(--hair)' }}>
          {/* Glowing Filled Progress Trail */}
          <div
            className="w-full rounded-full"
            style={{
              height: `${pct}%`,
              background: 'linear-gradient(180deg, var(--up-fill), var(--accent))',
            }}
          />

          {/* Waypoint Dots */}
          {MARKERS.map((m) => (
            <button
              key={m.sym}
              type="button"
              onClick={() => scrollToPct(m.pct)}
              title={`Jump to ${m.label}`}
              aria-label={`Scroll to ${m.label}`}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full border-0 cursor-pointer p-0"
              style={{
                top: `${m.pct}%`,
                background: pct >= m.pct ? 'var(--accent-ink)' : 'var(--hair-strong)',
              }}
            />
          ))}

          {/* Traveling Luminous 3D Diamond Beacon */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ top: `${pct}%` }}
          >
            <div
              className="h-3.5 w-3.5 rotate-45 rounded-[3px] transition-transform duration-150"
              style={{
                background: 'var(--accent)',
                transform: `scale(${1 + vel * 0.35})`,
                boxShadow: '0 0 12px rgba(232,93,34,0.85), inset 0 0 0 1px rgba(255,255,255,0.55)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Live Quant Depth Readout */}
      <div
        className="rounded-[10px] px-1.5 py-1 text-center font-mono leading-tight"
        style={{
          background: 'var(--glass-bar-bg)',
          backdropFilter: 'blur(12px)',
          boxShadow: 'inset 0 0 0 1px var(--hair)',
          minWidth: '34px',
        }}
      >
        <div className="text-[10px] font-bold" style={{ color: 'var(--accent-ink)' }}>{activeMarker.sym}</div>
        <div className="text-[8.5px] tabular" style={{ color: 'var(--fg-3)' }}>{Math.round(pct)}%</div>
      </div>

      <button
        type="button"
        onClick={() => scrollToPct(100)}
        title="Jump to footer"
        aria-label="Scroll to footer"
        className="h-6 w-6 rounded-full border-0 cursor-pointer flex items-center justify-center transition-colors hover:text-[var(--accent-ink)]"
        style={{ background: 'var(--glass-bar-bg)', backdropFilter: 'blur(12px)', color: 'var(--fg-3)', boxShadow: 'inset 0 0 0 1px var(--hair)' }}
      >
        <ArrowDown size={11} />
      </button>
    </aside>
  );
}
