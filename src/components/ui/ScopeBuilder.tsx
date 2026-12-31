import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

const MODULES = [
  { id: 'backtest', label: 'Honest Backtest Audit', desc: 'Dated Indian STT, slippage, lot sizes & VIX regime breakdown.' },
  { id: 'risk-gate', label: 'Risk Gate & Kill-Switch', desc: 'Max daily MTM cap, duplicate filter, cooldowns & F6/F7 exit.' },
  { id: 'static-ip', label: 'Static-IP Broker Routing', desc: 'Compliant whitelisted egress across Zerodha, Dhan, Kotak Neo, Angel & OpenAlgo.' },
  { id: 'dashboard', label: 'Live Telemetry Dashboard', desc: 'MTM curves, Greek drift, order latency histograms & Telegram alerts.' },
  { id: 'multi-expiry', label: 'Multi-Expiry Scheduler', desc: 'Automated W0 → M2 rolling state machine & rollover audit trail.' },
  { id: 'local-vault', label: 'AES-GCM Key Vault', desc: 'Zero cloud secret storage — browser/host-local key isolation.' },
];

export default function ScopeBuilder() {
  const [selected, setSelected] = useState<string[]>(['backtest', 'risk-gate', 'static-ip']);
  const [tier, setTier] = useState<'Retail' | 'Desk / Prop' | 'HNI'>('Retail');

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const scopeParam = encodeURIComponent(`${tier}: ${selected.join(', ') || 'Discovery'}`);
  const topicParam = tier === 'HNI' ? 'hni' : 'custom-algo';
  const href = `/connect?topic=${topicParam}&scope=${scopeParam}`;

  return (
    <div className="pk-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="pk-eyebrow">Interactive Scope Configurator</span>
          <h3 className="font-display text-[21px] font-bold m-0">Assemble your custom architecture stack.</h3>
        </div>
        <div className="inline-flex gap-1 p-1 rounded-full" style={{ background: 'var(--neutral-wash)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}>
          {(['Retail', 'Desk / Prop', 'HNI'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTier(t)}
              className="rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold border-0 cursor-pointer transition-all"
              style={
                tier === t
                  ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                  : { background: 'transparent', color: 'var(--fg-2)' }
              }
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {MODULES.map((m) => {
          const on = selected.includes(m.id);
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => toggle(m.id)}
              className="text-left rounded-[16px] p-4 border-0 cursor-pointer transition-all flex flex-col gap-1.5"
              style={{
                background: on ? 'var(--accent-wash)' : 'var(--surface)',
                boxShadow: on
                  ? 'inset 0 0 0 1.5px var(--accent-edge)'
                  : 'inset 0 0 0 var(--hair-w) var(--hair)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[14px] font-bold" style={{ color: 'var(--fg)' }}>{m.label}</span>
                <span
                  className="h-5 w-5 rounded-full flex items-center justify-center shrink-0"
                  style={
                    on
                      ? { background: 'var(--accent)', color: 'var(--on-accent)' }
                      : { background: 'var(--neutral-wash)', boxShadow: 'inset 0 0 0 1px var(--hair-strong)' }
                  }
                >
                  {on && <Check size={11} strokeWidth={3} />}
                </span>
              </div>
              <span className="text-[12px] leading-[1.5]" style={{ color: 'var(--fg-2)' }}>{m.desc}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t" style={{ borderColor: 'var(--hair-soft)' }}>
        <div className="font-mono text-[12px]" style={{ color: 'var(--fg-2)' }}>
          Selected for <strong style={{ color: 'var(--fg)' }}>{tier}</strong>:{' '}
          <span style={{ color: 'var(--accent-ink)' }}>{selected.length} module{selected.length === 1 ? '' : 's'}</span>
        </div>
        <a href={href} className="pk-glow-btn">
          <span className="pk-glow-btn__face !min-h-[42px] !text-[13.5px]">
            Pre-fill Scope Inquiry <ArrowRight size={14} />
          </span>
        </a>
      </div>
    </div>
  );
}
