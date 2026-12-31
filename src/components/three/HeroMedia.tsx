import { useState } from 'react';
import VolSurfaceHero from './VolSurfaceHero';

/**
 * Dual-mode flagship hero visual:
 * - Default: cinema-grade looping implied-volatility surface video (/assets/hero-loop.mp4)
 * - Toggleable: interactive cursor-orbiting Three.js 3D Volatility Surface WebGL canvas
 */
export default function HeroMedia() {
  const [mode, setMode] = useState<'video' | '3d'>('video');

  return (
    <div className="relative">
      {mode === 'video' ? (
        <div
          className="relative h-[300px] sm:h-[380px] lg:h-[430px] w-full rounded-[24px] overflow-hidden"
          style={{
            background: '#141414',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 0 1px var(--hair-strong), 0 24px 60px -20px rgba(0,0,0,0.75)',
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/brand/hero-vol-fallback.jpg"
            className="h-full w-full object-cover block"
          >
            <source src="/assets/hero-loop.mp4" type="video/mp4" />
          </video>

          {/* Subtle bottom scrim for crisp axis caption legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,20,20,0.12) 0%, transparent 25%, transparent 72%, rgba(20,20,20,0.68) 100%)',
            }}
          />

          <div
            className="pointer-events-none absolute bottom-3.5 left-4 font-mono text-[10px] uppercase tracking-[0.08em]"
            style={{ color: 'rgba(244,243,239,0.75)' }}
          >
            Volatility Surface · Quant Loop
          </div>
        </div>
      ) : (
        <VolSurfaceHero />
      )}

      {/* Mode Switch Pill */}
      <div
        className="absolute top-3.5 right-3.5 z-20 inline-flex items-center p-1 rounded-full gap-0.5"
        style={{
          background: 'rgba(20,20,20,0.72)',
          backdropFilter: 'blur(12px) saturate(160%)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.14)',
        }}
        role="group"
        aria-label="Hero visualization mode"
      >
        <button
          type="button"
          onClick={() => setMode('video')}
          className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] border-0 cursor-pointer transition-colors"
          style={
            mode === 'video'
              ? { background: '#E85D22', color: '#1F0D14' }
              : { background: 'transparent', color: '#D4D2CC' }
          }
        >
          Film
        </button>
        <button
          type="button"
          onClick={() => setMode('3d')}
          className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] border-0 cursor-pointer transition-colors"
          style={
            mode === '3d'
              ? { background: '#E85D22', color: '#1F0D14' }
              : { background: 'transparent', color: '#D4D2CC' }
          }
        >
          3D Orbit
        </button>
      </div>
    </div>
  );
}
