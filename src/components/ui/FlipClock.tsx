import { useEffect, useState } from 'react';

interface ClockState {
  label: string;
  sublabel: string;
  status: 'open' | 'closed' | 'weekend';
  hours: string;
  mins: string;
  secs: string;
  istTime: string;
}

function getIstClock(): ClockState {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  const day = ist.getDay(); // 0 Sun, 6 Sat
  const h = ist.getHours();
  const m = ist.getMinutes();
  const s = ist.getSeconds();
  const minsOfDay = h * 60 + m;

  const pad = (n: number) => String(n).padStart(2, '0');
  const istTime = `${pad(h)}:${pad(m)}:${pad(s)} IST`;

  const openMin = 9 * 60 + 15;
  const closeMin = 15 * 60 + 30;

  let target = new Date(ist);
  let label = 'Next NSE Session';
  let sublabel = 'Opens 09:15 IST';
  let status: ClockState['status'] = 'closed';

  if (day >= 1 && day <= 5 && minsOfDay >= openMin && minsOfDay < closeMin) {
    target.setHours(15, 30, 0, 0);
    label = 'NSE Market Open';
    sublabel = 'Closes 15:30 IST';
    status = 'open';
  } else {
    if (day === 0) {
      target.setDate(target.getDate() + 1);
      status = 'weekend';
    } else if (day === 6) {
      target.setDate(target.getDate() + 2);
      status = 'weekend';
    } else if (minsOfDay >= closeMin) {
      target.setDate(target.getDate() + (day === 5 ? 3 : 1));
    }
    target.setHours(9, 15, 0, 0);
  }

  const diffSec = Math.max(0, Math.floor((target.getTime() - ist.getTime()) / 1000));
  const dh = Math.floor(diffSec / 3600);
  const dm = Math.floor((diffSec % 3600) / 60);
  const ds = diffSec % 60;

  return {
    label,
    sublabel,
    status,
    hours: pad(dh),
    mins: pad(dm),
    secs: pad(ds),
    istTime,
  };
}

function FlipTile({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="relative flex flex-col items-center">
      <div
        className="relative flex h-[54px] w-[62px] sm:h-[62px] sm:w-[70px] items-center justify-center rounded-[10px] overflow-hidden tabular font-mono text-[26px] sm:text-[30px] font-semibold tracking-[-0.04em]"
        style={{
          background: 'var(--card)',
          color: 'var(--fg)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 0 var(--hair-w) var(--hair), 0 1px 0 var(--slab), 0 8px 18px -10px rgba(0,0,0,0.55)',
        }}
      >
        <span className="relative z-10">{value}</span>
        {/* Mechanical hinge split line (from ipodecode FlipClock) */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 z-20"
          style={{ background: 'rgba(0,0,0,0.45)' }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.06), transparent)' }}
        />
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.09em] mt-1.5" style={{ color: 'var(--fg-3)' }}>
        {unit}
      </span>
    </div>
  );
}

export default function FlipClock() {
  const [clock, setClock] = useState<ClockState | null>(null);

  useEffect(() => {
    setClock(getIstClock());
    const id = window.setInterval(() => setClock(getIstClock()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const c = clock ?? {
    label: 'NSE Market Clock',
    sublabel: '09:15 – 15:30 IST',
    status: 'closed',
    hours: '--',
    mins: '--',
    secs: '--',
    istTime: '--:--:-- IST',
  };

  return (
    <div className="pk-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span
            className={c.status === 'open' ? 'pk-pulse-dot' : 'h-2 w-2 rounded-full'}
            style={c.status === 'open' ? undefined : { background: 'var(--accent)' }}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.09em] font-semibold" style={{ color: c.status === 'open' ? 'var(--up)' : 'var(--accent-ink)' }}>
            {c.label}
          </span>
        </div>
        <div className="font-display text-[19px] font-bold tracking-[-0.02em]" style={{ color: 'var(--fg)' }}>
          {c.sublabel}
        </div>
        <div className="font-mono text-[12px] tabular" style={{ color: 'var(--fg-3)' }}>
          Live IST: {c.istTime} · Mon–Fri (Excl. NSE Holidays)
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <FlipTile value={c.hours} unit="HRS" />
        <span className="font-mono text-[22px] pb-5 opacity-40" style={{ color: 'var(--fg-2)' }}>:</span>
        <FlipTile value={c.mins} unit="MIN" />
        <span className="font-mono text-[22px] pb-5 opacity-40" style={{ color: 'var(--fg-2)' }}>:</span>
        <FlipTile value={c.secs} unit="SEC" />
      </div>
    </div>
  );
}
