import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Search, Copy, Check, ArrowUpRight } from 'lucide-react';
import { FULL_TERMINAL_ROUTES, ROUTE_GROUPS } from '@/data/terminalRoutesFull';

export default function FeatureDirectory() {
  const [group, setGroup] = useState<string>('All');
  const [q, setQ] = useState('');
  const [copiedRoute, setCopiedRoute] = useState<string | null>(null);
  const [siteIsLight, setSiteIsLight] = useState(false);

  useEffect(() => {
    const sync = () => setSiteIsLight(document.documentElement.classList.contains('light'));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  const copyRoute = (e: MouseEvent, route: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(route).catch(() => {});
    setCopiedRoute(route);
    window.setTimeout(() => setCopiedRoute((c) => (c === route ? null : c)), 1400);
  };

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return FULL_TERMINAL_ROUTES.filter((item) => {
      if (group !== 'All' && item.group !== group) return false;
      if (!query) return true;
      return (
        item.page.toLowerCase().includes(query) ||
        item.route.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.group.toLowerCase().includes(query)
      );
    });
  }, [group, q]);

  // Inverse theme screenshot: Dark site -> Light OT shot, Light site -> Dark OT shot
  const shotFolder = siteIsLight ? 'dark' : 'light';

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {ROUTE_GROUPS.map((g) => {
            const on = group === g;
            const count = g === 'All' ? FULL_TERMINAL_ROUTES.length : FULL_TERMINAL_ROUTES.filter((r) => r.group === g).length;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium border-0 cursor-pointer transition-all"
                style={
                  on
                    ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                    : { background: 'var(--neutral-wash)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }
                }
              >
                {g}
                <span className="font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        <label className="relative flex items-center shrink-0">
          <Search size={14} className="absolute left-3.5" style={{ color: 'var(--fg-3)' }} />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter all 30 routes…"
            className="h-9 w-full lg:w-[250px] rounded-full pl-9 pr-4 text-[13px] border-0 outline-none"
            style={{ background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)' }}
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px]" style={{ color: 'var(--fg-3)' }}>
        <span>Showing {filtered.length} of {FULL_TERMINAL_ROUTES.length} documented pages &amp; real screenshots</span>
        <span>Click any card for full guide &amp; inverse-theme capture</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <a
            key={item.num}
            href={`/options-terminal/routes/${item.slug}`}
            className="pk-card pk-card-interactive overflow-hidden no-underline flex flex-col group"
          >
            {/* Real Route Thumbnail */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b" style={{ borderColor: 'var(--hair-soft)', background: siteIsLight ? '#161618' : '#F2F1EA' }}>
              <img
                src={`/shots/routes/${shotFolder}/${item.slug}.webp`}
                alt={`${item.page} screenshot`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                className="absolute top-2.5 left-2.5 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold"
                style={{
                  background: 'rgba(20,20,22,0.78)',
                  color: '#F4F3EF',
                  backdropFilter: 'blur(8px)',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.16)',
                }}
              >
                {String(item.num).padStart(2, '0')} · {item.group}
              </div>
              {item.shortcut && (
                <kbd
                  className="absolute top-2.5 right-2.5 font-mono text-[9.5px] px-1.5 py-0.5 rounded-[5px]"
                  style={{ background: 'rgba(20,20,22,0.78)', color: '#F48B57', backdropFilter: 'blur(8px)' }}
                >
                  {item.shortcut}
                </kbd>
              )}
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-[16px] font-bold m-0 group-hover:text-[var(--accent-ink)] transition-colors" style={{ color: 'var(--fg)' }}>
                    {item.page}
                  </h3>
                  {item.badge && (
                    <span className={`pk-badge !h-[18px] !px-1.5 !text-[9.5px] shrink-0 ${item.badge === 'Beta' ? 'pk-badge--warn' : item.badge === 'New' ? 'pk-badge--accent' : 'pk-badge--info'}`}>
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-[12.5px] leading-[1.55] m-0" style={{ color: 'var(--fg-2)' }}>
                  {item.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2.5 mt-auto border-t" style={{ borderColor: 'var(--hair-soft)' }}>
                <span className="font-mono text-[10.5px] truncate" style={{ color: 'var(--accent-ink)' }}>
                  {item.route}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => copyRoute(e, item.route)}
                    title={`Copy route ${item.route}`}
                    aria-label={`Copy route ${item.route}`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border-0 cursor-pointer"
                    style={{ background: 'var(--neutral-wash)', color: copiedRoute === item.route ? 'var(--up)' : 'var(--fg-3)' }}
                  >
                    {copiedRoute === item.route ? <Check size={11} /> : <Copy size={11} />}
                  </button>
                  <ArrowUpRight size={13} style={{ color: 'var(--fg-3)' }} />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
