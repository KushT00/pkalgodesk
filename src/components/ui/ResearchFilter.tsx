import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

interface PostSummary {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  publishedAt: string;
  readTime: string;
  coverImage?: string;
}

export default function ResearchFilter({ posts }: { posts: PostSummary[] }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts],
  );
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return posts.filter((p) => {
      if (cat !== 'All' && p.category !== cat) return false;
      if (!query) return true;
      return (
        p.title.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    });
  }, [posts, cat, q]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => {
            const on = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className="rounded-full px-3.5 py-1.5 text-[12.5px] font-medium border-0 cursor-pointer transition-all"
                style={
                  on
                    ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                    : { background: 'var(--neutral-wash)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }
                }
              >
                {c}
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
            placeholder="Search research, Greeks, STT…"
            className="h-9 w-full lg:w-[270px] rounded-full pl-9 pr-4 text-[13px] border-0 outline-none"
            style={{ background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)' }}
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="text-[14px] py-10 text-center" style={{ color: 'var(--fg-3)' }}>
          No articles matched &ldquo;{q}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <a
              key={p.slug}
              href={`/research/${p.slug}`}
              className="pk-card pk-card-interactive overflow-hidden no-underline flex flex-col group"
            >
              {p.coverImage && (
                <div className="aspect-[16/9] overflow-hidden border-b" style={{ borderColor: 'var(--hair-soft)', background: 'var(--surface)' }}>
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]" style={{ color: 'var(--fg-3)' }}>
                    <span className="pk-badge pk-badge--accent !h-[20px] !text-[10px]">{p.category}</span>
                    <span className="font-mono">{p.readTime}</span>
                  </div>
                  <h2 className="font-display text-[17.5px] font-bold leading-[1.28] m-0 group-hover:text-[var(--accent-ink)] transition-colors" style={{ color: 'var(--fg)' }}>
                    {p.title}
                  </h2>
                  <p className="text-[13.5px] leading-[1.58] m-0" style={{ color: 'var(--fg-2)' }}>
                    {p.subtitle}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t text-[12px]" style={{ borderColor: 'var(--hair-soft)' }}>
                  <span className="font-mono" style={{ color: 'var(--fg-3)' }}>{p.publishedAt}</span>
                  <span className="font-semibold" style={{ color: 'var(--accent-ink)' }}>Read →</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
