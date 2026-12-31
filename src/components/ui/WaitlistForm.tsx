import { useState, type FormEvent } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SITE } from '@/data/site';

interface Props {
  compact?: boolean;
  source?: string;
}

export default function WaitlistForm({ compact = false, source = 'options-terminal' }: Props) {
  const [email, setEmail] = useState('');
  const [broker, setBroker] = useState('Zerodha');
  const [role, setRole] = useState('Active F&O Trader');
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    try {
      if (SITE.formEndpoint) {
        await fetch(SITE.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ type: 'waitlist', source, email, broker, role }),
        });
      }
      localStorage.setItem('pk-waitlist-email', email.trim());
      setSubmitted(true);
    } finally {
      setBusy(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="rounded-[16px] p-5 flex items-start gap-3"
        style={{ background: 'var(--up-wash)', boxShadow: 'inset 0 0 0 1px var(--up-edge)' }}
      >
        <CheckCircle2 size={20} className="shrink-0 mt-0.5" style={{ color: 'var(--up)' }} />
        <div>
          <div className="font-display font-bold text-[15px]" style={{ color: 'var(--fg)' }}>
            You&rsquo;re on the Options Terminal waitlist!
          </div>
          <p className="text-[13px] mt-1 mb-0" style={{ color: 'var(--fg-2)' }}>
            We&rsquo;ve logged <strong style={{ color: 'var(--fg)' }}>{email}</strong> locally for early-access
            onboarding{SITE.formEndpoint ? ' and dispatched your request.' : ' — wire SITE.formEndpoint in src/data/site.ts to receive live submissions.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? 'flex flex-col sm:flex-row gap-2.5' : 'space-y-3'}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@domain.com"
        aria-label="Email address"
        className="h-11 flex-1 rounded-full px-4 text-[14px] outline-none border-0"
        style={{
          background: 'var(--control)',
          color: 'var(--fg)',
          boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)',
        }}
      />
      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={broker}
            onChange={(e) => setBroker(e.target.value)}
            aria-label="Primary broker"
            className="h-11 rounded-full px-4 text-[13.5px] outline-none border-0"
            style={{
              background: 'var(--control)',
              color: 'var(--fg)',
              boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)',
            }}
          >
            <option>Zerodha</option>
            <option>Kotak Neo</option>
            <option>Dhan</option>
            <option>Angel One</option>
            <option>Upstox</option>
            <option>Fyers</option>
            <option>Other Indian Broker</option>
          </select>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            aria-label="Trading profile"
            className="h-11 rounded-full px-4 text-[13.5px] outline-none border-0"
            style={{
              background: 'var(--control)',
              color: 'var(--fg)',
              boxShadow: 'var(--shadow-control), inset 0 0 0 var(--hair-w) var(--hair)',
            }}
          >
            <option>Active F&amp;O Trader</option>
            <option>Options Seller / Writer</option>
            <option>Quant / Algo Builder</option>
            <option>HNI / Family Office</option>
            <option>Learner / Student</option>
          </select>
        </div>
      )}
      <button type="submit" disabled={busy} className="pk-glow-btn shrink-0">
        <span className="pk-glow-btn__face">
          {busy ? 'Joining…' : 'Join Early Access'}
          <ArrowRight size={14} />
        </span>
      </button>
    </form>
  );
}
