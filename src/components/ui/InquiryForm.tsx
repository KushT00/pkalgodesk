import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { SITE } from '@/data/site';

const TOPICS = [
  { id: 'terminal', label: 'Options Terminal Access' },
  { id: 'custom-algo', label: 'Custom Algo Build' },
  { id: 'hni', label: 'HNI / Desk Inquiry' },
  { id: 'collab', label: 'General / Collaboration' },
] as const;

export default function InquiryForm() {
  const [topic, setTopic] = useState<string>('custom-algo');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [capital, setCapital] = useState('Not specified');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('topic');
    if (t && TOPICS.some((x) => x.id === t)) setTopic(t);
    const scope = params.get('scope');
    if (scope) {
      setMessage((prev) => prev || `Requested architecture scope — ${scope}\n\nInstrument universe & broker notes:\n`);
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (SITE.formEndpoint) {
      await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ topic, name, email, capital, message }),
      });
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pk-card p-8 text-center space-y-3">
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
          style={{ background: 'var(--up-wash)', color: 'var(--up)' }}
        >
          <CheckCircle2 size={24} />
        </div>
        <h3 className="font-display text-[22px] font-bold m-0">Inquiry Recorded</h3>
        <p className="text-[14.5px] max-w-[440px] mx-auto m-0" style={{ color: 'var(--fg-2)' }}>
          Thanks, <strong style={{ color: 'var(--fg)' }}>{name}</strong>. Parshva &amp; Kush will review your{' '}
          <strong style={{ color: 'var(--accent-ink)' }}>
            {TOPICS.find((t) => t.id === topic)?.label}
          </strong>{' '}
          note and reach out to <strong style={{ color: 'var(--fg)' }}>{email}</strong>.
        </p>
        {!SITE.formEndpoint && (
          <p className="text-[12px] font-mono pt-2 m-0" style={{ color: 'var(--fg-3)' }}>
            Ready for Formspree / Web3Forms / Vercel API — set SITE.formEndpoint in src/data/site.ts
          </p>
        )}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage('');
            }}
            className="pk-btn-glass"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="pk-card p-6 sm:p-8 space-y-5">
      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.09em] block mb-2.5" style={{ color: 'var(--fg-3)' }}>
          Select Inquiry Type
        </span>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => {
            const active = topic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopic(t.id)}
                className="rounded-full px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer border-0 transition-all"
                style={
                  active
                    ? { background: 'var(--accent)', color: 'var(--on-accent)', boxShadow: '0 6px 16px -8px rgba(232,93,34,0.8)' }
                    : { background: 'var(--neutral-wash)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-[12.5px] font-medium" style={{ color: 'var(--fg-2)' }}>Full name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full h-11 rounded-[12px] px-3.5 text-[14px] border-0 outline-none"
            style={{ background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)' }}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[12.5px] font-medium" style={{ color: 'var(--fg-2)' }}>Email address</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="w-full h-11 rounded-[12px] px-3.5 text-[14px] border-0 outline-none"
            style={{ background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)' }}
          />
        </label>
      </div>

      {(topic === 'custom-algo' || topic === 'hni') && (
        <label className="block space-y-1.5">
          <span className="text-[12.5px] font-medium" style={{ color: 'var(--fg-2)' }}>Indicative Deployment / Project Scale</span>
          <select
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
            className="w-full h-11 rounded-[12px] px-3.5 text-[14px] border-0 outline-none"
            style={{ background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)' }}
          >
            <option>Not specified</option>
            <option>Under ₹10 Lakhs (Personal Automation)</option>
            <option>₹10L – ₹50L (Active Trader)</option>
            <option>₹50L – ₹2 Cr (HNI / Prop Desk)</option>
            <option>₹2 Cr+ (Institutional / Custom Infra)</option>
          </select>
        </label>
      )}

      <label className="block space-y-1.5">
        <span className="text-[12.5px] font-medium" style={{ color: 'var(--fg-2)' }}>Tell us what you&rsquo;re building or exploring</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Broker setup, market instruments (NIFTY/BANKNIFTY/SENSEX), automation goals, or feedback…"
          className="w-full rounded-[12px] p-3.5 text-[14px] border-0 outline-none resize-y"
          style={{ background: 'var(--control)', color: 'var(--fg)', boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)' }}
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <span className="text-[11.5px]" style={{ color: 'var(--fg-3)' }}>
          Technology &amp; educational inquiry only. No advisory solicitation.
        </span>
        <button type="submit" className="pk-glow-btn">
          <span className="pk-glow-btn__face">
            Send Inquiry
            <Send size={14} />
          </span>
        </button>
      </div>
    </form>
  );
}
