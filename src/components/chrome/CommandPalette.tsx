import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, Terminal, BookOpen, Cpu, BarChart3, Layers, Users, Mail, Zap, Volume2, Sun, Eye } from 'lucide-react';
import { FULL_TERMINAL_ROUTES } from '@/data/terminalRoutesFull';
import { isSoundEnabled, setSoundEnabled, playChime, playTick } from '@/lib/sound';

type Kind = 'Pages' | 'Routes' | 'Strategies' | 'Content' | 'Actions';

interface Entry {
  id: string;
  title: string;
  desc: string;
  href?: string;
  action?: 'theme' | 'cvd' | 'sound';
  kind: Kind;
  badge?: string;
  shortcut?: string;
  routePath?: string;
  previewSlug?: string;
  icon: 'page' | 'terminal' | 'algo' | 'blog' | 'glossary' | 'team' | 'mail' | 'action-theme' | 'action-cvd' | 'action-sound';
}

const CORE_ENTRIES: Entry[] = [
  { id: 'home', title: 'Home', desc: 'Flagship overview, live WebGL volatility surface & quant desk flow', href: '/', kind: 'Pages', icon: 'page' },
  { id: 'ot', title: 'Options Terminal', desc: 'Flagship 30-route suite + recorded live app walkthrough', href: '/options-terminal', kind: 'Pages', badge: 'Flagship', icon: 'terminal' },
  { id: 'ot-dir', title: '30-Route Feature Directory', desc: 'Visual gallery with real screenshots for every route', href: '/options-terminal/features', kind: 'Pages', badge: '30', icon: 'terminal' },
  { id: 'as', title: 'Algo Stack', desc: 'In-house systematic tracks & Active Stack Matrix', href: '/algo-stack', kind: 'Strategies', badge: '5 Tracks', icon: 'algo' },
  { id: 'as-perf', title: 'Sandbox Telemetry', desc: 'Paper / Sandbox EOD equity curve, drawdown & latency', href: '/algo-stack/performance', kind: 'Strategies', badge: 'Sandbox', icon: 'algo' },
  { id: 'custom', title: 'Custom Algo Engineering', desc: 'Interactive 3D execution pipeline & architecture configurator', href: '/custom-algos', kind: 'Pages', icon: 'page' },
  { id: 'research', title: 'Research & Journal', desc: '12 technical deep-dives with worked ₹ examples & tables', href: '/research', kind: 'Content', badge: '12', icon: 'blog' },
  { id: 'learn', title: 'Learn Hub', desc: '7 paths, 16 lessons, 6 simulators & glossary links', href: '/learn', kind: 'Content', icon: 'glossary' },
  { id: 'glossary', title: 'F&O Quant Glossary', desc: 'A–Z definitions for Greeks, GEX, IVR, IVP & Exercise STT', href: '/learn/glossary', kind: 'Content', badge: '22', icon: 'glossary' },
  { id: 'about', title: 'Founders & Story', desc: 'Parshva Shah & Kush Tejani — 3D PK mark & timeline', href: '/about', kind: 'Pages', icon: 'team' },
  { id: 'roadmap', title: 'Product Roadmap', desc: 'Phased 2026–2027 engineering timeline', href: '/roadmap', kind: 'Pages', icon: 'page' },
  { id: 'connect', title: 'Connect / Waitlist', desc: 'Early access, custom builds & HNI/desk inquiries', href: '/connect', kind: 'Pages', icon: 'mail' },
  { id: 'act-theme', title: 'Toggle Dark / Light Theme', desc: 'Switch between Obsidian Slate (#141414) & Warm Alabaster (#F4F3EF)', action: 'theme', kind: 'Actions', icon: 'action-theme' },
  { id: 'act-cvd', title: 'Toggle CVD Blue/Orange Palette', desc: 'Switch colour-blind safe semantic profit/loss colors globally', action: 'cvd', kind: 'Actions', icon: 'action-cvd' },
  { id: 'act-sound', title: 'Toggle Subtle UI Sound Effects', desc: 'Mute or enable Web Audio tactile clicks & chimes', action: 'sound', kind: 'Actions', icon: 'action-sound' },
];

const ROUTE_ENTRIES: Entry[] = FULL_TERMINAL_ROUTES.map((r) => ({
  id: `rt-${r.slug}`,
  title: r.page,
  desc: r.summary,
  href: `/options-terminal/routes/${r.slug}`,
  kind: 'Routes',
  badge: r.group,
  shortcut: r.shortcut,
  routePath: r.route,
  previewSlug: r.slug,
  icon: 'terminal',
}));

const ALL_ENTRIES: Entry[] = [...CORE_ENTRIES, ...ROUTE_ENTRIES];
const TABS: ('All' | Kind)[] = ['All', 'Routes', 'Pages', 'Strategies', 'Content', 'Actions'];

function EntryIcon({ type }: { type: Entry['icon'] }) {
  switch (type) {
    case 'terminal': return <Terminal size={14} />;
    case 'algo': return <BarChart3 size={14} />;
    case 'blog': return <BookOpen size={14} />;
    case 'glossary': return <Layers size={14} />;
    case 'team': return <Users size={14} />;
    case 'mail': return <Mail size={14} />;
    case 'action-theme': return <Sun size={14} />;
    case 'action-cvd': return <Eye size={14} />;
    case 'action-sound': return <Volume2 size={14} />;
    default: return <Cpu size={14} />;
  }
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'All' | Kind>('All');
  const [idx, setIdx] = useState(0);
  const [siteIsLight, setSiteIsLight] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const sync = () => setSiteIsLight(document.documentElement.classList.contains('light'));
    sync();
    window.addEventListener('pk-theme-change', sync);
    return () => window.removeEventListener('pk-theme-change', sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = tab === 'All' ? ALL_ENTRIES : ALL_ENTRIES.filter((e) => e.kind === tab);
    if (!q) return tab === 'All' ? [...CORE_ENTRIES.slice(0, 8), ...ROUTE_ENTRIES.slice(1, 10)] : pool;
    return pool
      .map((e) => {
        const t = e.title.toLowerCase();
        const rp = (e.routePath || '').toLowerCase();
        const d = e.desc.toLowerCase();
        let score = 0;
        if (t === q || rp === q) score = 100;
        else if (t.startsWith(q) || rp.startsWith('/' + q)) score = 75;
        else if (t.includes(q)) score = 50;
        else if (rp.includes(q)) score = 40;
        else if ((e.badge || '').toLowerCase().includes(q)) score = 30;
        else if (d.includes(q)) score = 15;
        return { e, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.e);
  }, [query, tab]);

  useEffect(() => { setIdx(0); }, [query, tab]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => {
          if (!v) playChime();
          return !v;
        });
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    const onTrigger = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-open-palette]')) {
        e.preventDefault();
        playChime();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onTrigger);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onTrigger);
    };
  }, [open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 20);
    else {
      setQuery('');
      setTab('All');
    }
  }, [open]);

  const runItem = (item: Entry) => {
    if (item.action === 'theme') {
      const next = !document.documentElement.classList.contains('light');
      document.documentElement.classList.toggle('light', next);
      localStorage.setItem('pk-theme', next ? 'light' : 'dark');
      window.dispatchEvent(new CustomEvent('pk-theme-change'));
      playChime();
      setOpen(false);
    } else if (item.action === 'cvd') {
      const on = document.documentElement.getAttribute('data-palette') === 'cvd';
      if (on) document.documentElement.removeAttribute('data-palette');
      else document.documentElement.setAttribute('data-palette', 'cvd');
      localStorage.setItem('pk-palette', on ? 'default' : 'cvd');
      window.dispatchEvent(new CustomEvent('pk-theme-change'));
      playTick();
      setOpen(false);
    } else if (item.action === 'sound') {
      const next = !isSoundEnabled();
      setSoundEnabled(next);
      if (next) setTimeout(() => playChime(), 20);
      setOpen(false);
    } else if (item.href) {
      playTick();
      window.location.href = item.href;
    }
  };

  if (!open) return null;
  const activeItem = filtered[idx];
  const shotFolder = siteIsLight ? 'dark' : 'light';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Jump to route or command"
      className="fixed inset-0 z-[90] flex items-start justify-center px-3 sm:px-6 pt-[9vh]"
      style={{ background: 'var(--scrim)', backdropFilter: 'blur(8px)' }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div
        className="w-full max-w-[820px] overflow-hidden rounded-[24px]"
        style={{
          background: 'var(--glass-menu-bg)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          boxShadow: 'var(--shadow-float), inset 0 1px 0 rgba(255,255,255,0.16), inset 0 0 0 1px var(--hair-strong)',
        }}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5" style={{ boxShadow: 'inset 0 -2px 0 rgba(232,93,34,0.65)' }}>
          <Search size={17} style={{ color: 'var(--accent-ink)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                playTick();
                setIdx((v) => (v + 1) % Math.max(1, filtered.length));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                playTick();
                setIdx((v) => (v - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
              } else if (e.key === 'Enter' && activeItem) {
                runItem(activeItem);
              }
            }}
            placeholder="Search all 30 terminal routes, /paths, strategies, actions…"
            className="w-full bg-transparent text-[14.5px] outline-none border-0 shadow-none"
            style={{ color: 'var(--fg)', boxShadow: 'none' }}
          />
          <span className="font-mono text-[10px] shrink-0 hidden sm:inline" style={{ color: 'var(--fg-3)' }}>
            {filtered.length} found
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="font-mono text-[10.5px] px-2 py-0.5 rounded-[5px] cursor-pointer border-0"
            style={{ background: 'var(--neutral-wash)', color: 'var(--fg-2)' }}
          >
            ESC
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 px-3 py-2 border-b" style={{ borderColor: 'var(--hair-soft)', background: 'var(--surface)' }}>
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => { setTab(t); playTick(); }}
              className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold border-0 cursor-pointer transition-colors"
              style={
                tab === t
                  ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                  : { background: 'transparent', color: 'var(--fg-2)' }
              }
            >
              {t}
            </button>
          ))}
        </div>

        {/* Split Results + Live Screenshot Preview Pane */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[300px] max-h-[430px]">
          <div className="md:col-span-7 overflow-y-auto p-2 space-y-0.5">
            {filtered.length === 0 ? (
              <p className="text-center text-[13px] py-12" style={{ color: 'var(--fg-3)' }}>
                No matches for &ldquo;{query}&rdquo;
              </p>
            ) : (
              filtered.map((item, i) => {
                const selected = i === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => runItem(item)}
                    className="w-full text-left flex items-center justify-between gap-2.5 rounded-[12px] px-3 py-2 border-0 cursor-pointer transition-colors"
                    style={selected ? { background: 'var(--accent-wash)' } : { background: 'transparent' }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px]"
                        style={{
                          background: selected ? 'var(--accent)' : 'var(--neutral-wash)',
                          color: selected ? 'var(--on-accent)' : 'var(--fg-2)',
                        }}
                      >
                        <EntryIcon type={item.icon} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold truncate" style={{ color: 'var(--fg)' }}>{item.title}</div>
                        <div className="text-[11px] font-mono truncate" style={{ color: 'var(--fg-3)' }}>
                          {item.routePath || item.href || item.kind}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.shortcut && (
                        <kbd className="font-mono text-[9.5px] px-1.5 py-0.5 rounded-[4px]" style={{ background: 'var(--neutral-wash)', color: 'var(--accent-ink)' }}>
                          {item.shortcut}
                        </kbd>
                      )}
                      <ArrowRight size={12} style={{ color: selected ? 'var(--accent-ink)' : 'var(--fg-3)' }} />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right Live Route Preview Panel (Desktop) */}
          <div className="hidden md:flex md:col-span-5 flex-col justify-between p-4 border-l" style={{ borderColor: 'var(--hair-soft)', background: 'var(--surface)' }}>
            {activeItem ? (
              <div className="space-y-3">
                {activeItem.previewSlug ? (
                  <div className="rounded-[12px] overflow-hidden border aspect-[16/10]" style={{ borderColor: 'var(--hair)' }}>
                    <img
                      src={`/shots/routes/${shotFolder}/${activeItem.previewSlug}.webp`}
                      alt={activeItem.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="rounded-[12px] p-5 flex items-center gap-3" style={{ background: 'var(--card)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}>
                    <Zap size={18} style={{ color: 'var(--accent-ink)' }} />
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--fg-2)' }}>
                      {activeItem.kind} · Quick Jump
                    </span>
                  </div>
                )}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-[15px] font-bold" style={{ color: 'var(--fg)' }}>{activeItem.title}</span>
                    {activeItem.badge && <span className="pk-badge pk-badge--accent !h-[18px] !text-[9px]">{activeItem.badge}</span>}
                  </div>
                  <p className="text-[12px] leading-[1.55] m-0" style={{ color: 'var(--fg-2)' }}>{activeItem.desc}</p>
                </div>
              </div>
            ) : (
              <div />
            )}

            <div className="flex items-center justify-between pt-3 border-t font-mono text-[10px]" style={{ borderColor: 'var(--hair-soft)', color: 'var(--fg-3)' }}>
              <span>↑↓ Navigate · ↵ Open</span>
              <span>ESC Close</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
