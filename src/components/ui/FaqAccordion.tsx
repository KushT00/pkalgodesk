import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Item {
  q: string;
  a: string;
}

export default function FaqAccordion({ items }: { items: Item[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pk-card divide-y overflow-hidden" style={{ borderColor: 'var(--hair-soft)' }}>
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <div key={item.q} style={{ borderColor: 'var(--hair-soft)' }}>
            <button
              type="button"
              onClick={() => setOpenIdx(open ? null : i)}
              aria-expanded={open}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer transition-colors hover:bg-[var(--neutral-wash)]"
            >
              <span className="font-display text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.35]" style={{ color: 'var(--fg)' }}>
                {item.q}
              </span>
              <ChevronDown
                size={18}
                className="shrink-0 transition-transform duration-200"
                style={{
                  color: open ? 'var(--accent-ink)' : 'var(--fg-3)',
                  transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
            </button>
            {open && (
              <div className="px-6 pb-5 pt-0 text-[14.5px] leading-[1.68]" style={{ color: 'var(--fg-2)' }}>
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
