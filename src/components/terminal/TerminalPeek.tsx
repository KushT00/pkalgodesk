import { useEffect, useState } from 'react';
import { Maximize2, X, ArrowUpRight } from 'lucide-react';

type TabId = 'dashboard' | 'chain' | 'gex' | 'volatility' | 'builder' | 'backtest' | 'onecliq';
type PreviewMode = 'inverse' | 'dark' | 'light';

interface ShotTab {
  id: TabId;
  label: string;
  route: string;
  href: string;
  darkSrc: string;
  lightSrc: string;
  cvdDarkSrc?: string;
  cvdLightSrc?: string;
  caption: string;
}

const TABS: ShotTab[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    route: '/',
    href: '/options-terminal/fii-dii-futures',
    darkSrc: '/shots/ot-dashboard-dark.webp',
    lightSrc: '/shots/ot-dashboard-light.webp',
    caption: 'Live-ready Market Dashboard with 4 index sparkline cards, India VIX regime, daily market brief & 12 customizable sections.',
  },
  {
    id: 'chain',
    label: 'Option Chain',
    route: '/option-chain',
    href: '/options-terminal/option-chain',
    darkSrc: '/shots/ot-option-chain-dark.webp',
    lightSrc: '/shots/ot-option-chain-light.webp',
    cvdDarkSrc: '/shots/ot-cvd-mode.webp',
    cvdLightSrc: '/shots/ot-cvd-mode-light.webp',
    caption: 'Symmetric Calls | Strike | Puts chain with Black-76 Greeks, OI buildup badges (LB/SB/SC/LU), CW/PW/FLIP markers & volume spikes.',
  },
  {
    id: 'gex',
    label: 'GEX',
    route: '/gex',
    href: '/options-terminal/gex-gamma-exposure',
    darkSrc: '/shots/ot-gex-dark.webp',
    lightSrc: '/shots/ot-gex-light.webp',
    caption: 'Gamma Exposure profile switching cleanly between India Seller View and US Dealer Model with Call Wall, Put Wall & Gamma Flip.',
  },
  {
    id: 'volatility',
    label: 'Volatility',
    route: '/volatility',
    href: '/options-terminal/volatility-analytics',
    darkSrc: '/shots/ot-volatility-dark.webp',
    lightSrc: '/shots/ot-volatility-light.webp',
    caption: 'Black-76 Volatility Suite featuring IVR/IVP/VRP, realized vol estimators, SVI smile fits, term structure & 2D surfaces.',
  },
  {
    id: 'builder',
    label: 'Strategy Builder',
    route: '/strategy-builder',
    href: '/options-terminal/strategy-builder-optimizer',
    darkSrc: '/shots/ot-strategy-builder-dark.webp',
    lightSrc: '/shots/ot-strategy-builder-light.webp',
    caption: '10-leg multi-expiry payoff builder (Iron Condor shown) with Target Date & IV Crush sliders, ±1σ/±2σ bands & SPAN/STT math.',
  },
  {
    id: 'backtest',
    label: 'Backtester',
    route: '/backtest',
    href: '/options-terminal/options-backtester',
    darkSrc: '/shots/ot-backtester-dark.webp',
    lightSrc: '/shots/ot-backtester-light.webp',
    caption: 'Web Worker EOD options backtester displaying equity curve, underwater drawdown, win rate, profit factor & charges paid.',
  },
  {
    id: 'onecliq',
    label: '1Cliq Trade',
    route: '/one-cliq',
    href: '/options-terminal/one-cliq-paper-trading',
    darkSrc: '/shots/ot-one-cliq-dark.webp',
    lightSrc: '/shots/ot-one-cliq-light.webp',
    caption: 'Safety-first execution deck defaulting to ONE-CLICK OFF & PAPER mode with 4-gate arming, risk locks & F6/F7 panic exits.',
  },
];

export default function TerminalPeek() {
  const [tab, setTab] = useState<TabId>('chain');
  const [cvd, setCvd] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [siteIsLight, setSiteIsLight] = useState(false);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('inverse');

  useEffect(() => {
    const sync = () => {
      setSiteIsLight(document.documentElement.classList.contains('light'));
    };
    sync();
    window.addEventListener('pk-theme-change', sync);
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => {
      window.removeEventListener('pk-theme-change', sync);
      mo.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && zoomed) setZoomed(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  const active = TABS.find((t) => t.id === tab)!;

  // Inverse pairing rule:
  // Website Dark Mode -> Light Terminal Capture (#F4F5F0)
  // Website Light Mode -> Dark Terminal Capture (#161618)
  const showDarkShot = previewMode === 'inverse' ? siteIsLight : previewMode === 'dark';

  const imgSrc = cvd && active.cvdDarkSrc && active.cvdLightSrc
    ? (showDarkShot ? active.cvdDarkSrc : active.cvdLightSrc)
    : (showDarkShot ? active.darkSrc : active.lightSrc);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap gap-1 rounded-[14px] p-1"
          style={{ background: 'var(--neutral-wash)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair-soft)' }}
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                if (!t.cvdDarkSrc) setCvd(false);
              }}
              className="rounded-[10px] px-3 py-1.5 text-[12px] font-medium border-0 cursor-pointer transition-all"
              style={
                tab === t.id
                  ? { background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control)' }
                  : { background: 'transparent', color: 'var(--fg-2)' }
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Capture Theme Switcher (Auto Inverse default) */}
          <div
            className="inline-flex items-center p-0.5 rounded-full gap-0.5"
            role="group"
            aria-label="Screenshot theme contrast mode"
            style={{ background: 'var(--neutral-wash)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
          >
            {(
              [
                ['inverse', 'Auto Contrast'],
                ['light', 'Light UI'],
                ['dark', 'Dark UI'],
              ] as [PreviewMode, string][]
            ).map(([m, lbl]) => (
              <button
                key={m}
                type="button"
                onClick={() => setPreviewMode(m)}
                className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold border-0 cursor-pointer transition-colors"
                style={
                  previewMode === m
                    ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                    : { background: 'transparent', color: 'var(--fg-2)' }
                }
              >
                {lbl}
              </button>
            ))}
          </div>

          {active.cvdDarkSrc && (
            <button
              type="button"
              onClick={() => setCvd((v) => !v)}
              className={`pk-badge !h-[26px] !px-3 cursor-pointer border-0 ${cvd ? 'pk-badge--info' : 'pk-badge--muted'}`}
            >
              {cvd ? 'CVD Capture ON' : 'Compare CVD Mode'}
            </button>
          )}
        </div>
      </div>

      {/* Real Screenshot Frame (Adapts bezel to displayed capture contrast!) */}
      <div
        className="rounded-[20px] overflow-hidden group relative transition-colors duration-200"
        style={{
          background: showDarkShot ? '#161618' : '#F2F1EA',
          boxShadow: showDarkShot
            ? 'var(--shadow-float), inset 0 0 0 1px rgba(255,255,255,0.14)'
            : '0 26px 70px -20px rgba(0,0,0,0.65), inset 0 0 0 1px rgba(255,255,255,0.35)',
        }}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={imgSrc}
            alt={`PK AlgoDesk Options Terminal — ${active.label} (${showDarkShot ? 'Dark' : 'Light'} UI${cvd && active.cvdDarkSrc ? ', CVD Mode' : ''})`}
            className="h-full w-full object-cover object-top block transition-opacity duration-200"
            loading="eager"
          />

          <div
            className="pointer-events-none hidden"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label={`Expand ${active.label} screenshot`}
            className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium border-0 cursor-pointer opacity-92 hover:opacity-100 transition-opacity"
            style={{
              background: 'rgba(20,20,20,0.84)',
              color: '#F4F3EF',
              backdropFilter: 'blur(12px)',
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18)',
            }}
          >
            <Maximize2 size={12} />
            Inspect Full Res
          </button>
        </div>

        {/* Clean Caption Footer */}
        <div
          className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t"
          style={{ background: 'var(--card)', borderColor: 'var(--hair)' }}
        >
          <p className="text-[12.5px] m-0" style={{ color: 'var(--fg-2)' }}>
            <span className="font-mono text-[11px] mr-2" style={{ color: 'var(--accent-ink)' }}>
              {active.route}
            </span>
            {active.caption}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="pk-badge pk-badge--muted !h-[22px] !text-[9.5px] font-mono uppercase tracking-[0.05em]">
              {showDarkShot ? 'Dark Terminal' : 'Light Terminal'} · 1920×1200
            </span>
            <a
              href={active.href}
              className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold no-underline shrink-0"
              style={{ color: 'var(--accent-ink)' }}
            >
              Module Guide <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.label} full-resolution capture`}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          style={{ background: 'rgba(10,10,12,0.88)', backdropFilter: 'blur(10px)' }}
          onClick={() => setZoomed(false)}
        >
          <div className="relative max-w-[1440px] w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close fullscreen preview"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium border-0 cursor-pointer"
              style={{ background: 'rgba(255,255,255,0.12)', color: '#F4F3EF' }}
            >
              <X size={14} /> Close (ESC)
            </button>
            <img
              src={imgSrc}
              alt={`${active.label} full resolution`}
              className="w-full h-auto max-h-[84vh] object-contain rounded-[14px]"
              style={{ boxShadow: '0 32px 90px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.15)' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
