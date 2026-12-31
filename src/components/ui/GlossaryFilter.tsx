import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

interface TermSummary {
  slug: string;
  term: string;
  shortDef: string;
  category: string;
}

export default function GlossaryFilter({ terms }: { terms: TermSummary[] }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(terms.map((t) => t.category)))],
    [terms],
  );
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return terms.filter((t) => {
      if (cat !== 'All' && t.category !== cat) return false;
      if (!query) return true;
      return t.term.toLowerCase().includes(query) || t.shortDef.toLowerCase().includes(query);
    });
  }, [terms, cat, q]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className="rounded-full px-3.5 py-1.5 text-[12px] font-medium border-0 cursor-pointer"
              style={
                cat === c
                  ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                  : { background: 'var(--neutral-wash)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }
              }
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative flex items-center shrink-0">
          <Search size={14} className="absolute left-3.5" style={{ color: 'var(--fg-3)' }} />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search glossary terms…"
            className="h-9 w-full md:w-[240px] rounded-full pl-9 pr-4 text-[13px] border-0 outline-none"
            style={{ background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)' }}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <a
            key={t.slug}
            href={`/learn/glossary/${t.slug}`}
            className="pk-card pk-card-interactive p-5 no-underline flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <span className="pk-badge pk-badge--muted !h-[20px] !text-[10px]">{t.category}</span>
              <h2 className="font-display text-[17px] font-bold m-0" style={{ color: 'var(--fg)' }}>{t.term}</h2>
              <p className="text-[13px] leading-[1.58] m-0" style={{ color: 'var(--fg-2)' }}>{t.shortDef}</p>
            </div>
            <span className="text-[12px] font-semibold" style={{ color: 'var(--accent-ink)' }}>Full definition →</span>
          </a>
        ))}
      </div>
    </div>
  );
}
