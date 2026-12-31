export const SITE = {
  name: 'PK AlgoDesk',
  legalName: 'PK AlgoDesk Quant Systems',
  tagline: 'Quantitative Research, Derivatives Software & Systematic Trading Infrastructure',
  url: 'https://pkalgodesk.com',
  email: 'hello@pkalgodesk.com', // Replace with your official inbox
  // Wire any form endpoint here (Formspree, Web3Forms, or Vercel API route):
  formEndpoint: '',
  socials: {
    github: 'https://github.com/pkalgodesk',
    x: 'https://x.com/pkalgodesk',
    instagram: 'https://instagram.com/pkalgodesk',
    linkedin: 'https://linkedin.com/company/pkalgodesk',
    youtube: 'https://youtube.com/@pkalgodesk',
    telegram: 'https://t.me/pkalgodesk',
  },
  founders: [
    {
      name: 'Parshva Shah',
      initials: 'PS',
      role: 'Co-Founder · Quant Systems & Architecture',
      experience: '5+ yrs investing · 2+ yrs live F&O algo engineering',
      education: 'Final-year Engineering Student',
      bio: 'Designs multi-horizon derivatives architectures, broker execution infrastructure, local-first options analytics, and risk engines built for Indian index and equity F&O markets.',
      focus: ['Portfolio OS', 'Execution Infra', 'Options Terminal', 'Risk Engineering'],
    },
    {
      name: 'Kush Tejani',
      initials: 'KT',
      role: 'Co-Founder · Quantitative Research & Strategy Engineering',
      experience: '5+ yrs investing · 2+ yrs systematic strategy research',
      education: 'Final-year Engineering Student',
      bio: 'Builds systematic options buying, options selling, indicator-driven, and futures models with strict backtest hygiene covering slippage, STT regimes, volatility shifts, and drawdown control.',
      focus: ['Systematic Models', 'Backtest Hygiene', 'Volatility Research', 'Algo Stack'],
    },
  ],
  metrics: [
    { value: '30', label: 'Options Terminal Routes' },
    { value: '41', label: 'Indian Broker Adapters' },
    { value: '74', label: 'F&O Glossary Terms' },
    { value: '5+ yrs', label: 'Market Experience' },
    { value: '2+ yrs', label: 'Algo Engineering' },
  ],
  roadmap: [
    {
      phase: 'Phase 01',
      status: 'Active',
      title: 'PK AlgoDesk Options Terminal v1',
      desc: 'Local-first 30-route Indian F&O analytics suite with Option Chain, GEX, Volatility Surface, Strategy Builder, Optimizer, Backtester, Paper Trading, and encrypted AES-GCM broker vault.',
      tags: ['Web Local-First', '41 Brokers', 'CVD Mode'],
    },
    {
      phase: 'Phase 02',
      status: 'Building',
      title: 'Algo Stack Research & Telemetry Hub',
      desc: 'Structured strategy dossiers spanning multi-horizon theta harvesting, trend/mean-reversion engines, convexity breakouts, and futures models — synced cleanly with honest provenance labels.',
      tags: ['NIFTY', 'BANKNIFTY', 'SENSEX'],
    },
    {
      phase: 'Phase 03',
      status: 'Next',
      title: 'Desktop Native Companion App',
      desc: 'Packaged cross-platform desktop build with integrated local proxy, zero terminal setup, background snapshot recording, and low-latency broker routing.',
      tags: ['Windows', 'macOS', 'One-Click Setup'],
    },
    {
      phase: 'Phase 04',
      status: 'Planned',
      title: 'Mobile Companion & Alerts App',
      desc: 'Read-first live portfolio telemetry, expiry countdowns, risk-lock status, push alerts for gamma flips / OI walls / daily loss caps, and strategy research reading on the go.',
      tags: ['iOS', 'Android', 'Push Alerts'],
    },
    {
      phase: 'Phase 05',
      status: 'Future',
      title: 'Hosted Web Terminal & Quant APIs',
      desc: 'Modular future chapters adding cloud-synced workspaces, expanded F&O datasets, custom algo client portals, and educational interactive labs.',
      tags: ['Cloud Sync', 'Client Portal', 'API'],
    },
  ],
  faqs: [
    {
      q: 'Are you SEBI registered, and is this investment advice?',
      a: 'No. PK AlgoDesk is a financial technology and quantitative engineering company building analytics software, research journals, and custom trading infrastructure. Nothing on this site is investment advice, a buy/sell recommendation, or a solicitation to invest. As SEBI’s FY22–FY24 studies show, the vast majority of individual F&O traders incur losses — derivatives involve substantial risk.',
    },
    {
      q: 'Are the performance numbers live broker profits or sandbox reports?',
      a: 'We label every dataset honestly using the same provenance philosophy as our Options Terminal. The current EOD snapshot on /algo-stack/performance is explicitly badged as Paper / Sandbox EOD Sync (exported from sandbox.db) until audited live statements are published separately.',
    },
    {
      q: 'Do you reveal your proprietary strategy rules or entry parameters?',
      a: 'No. We share system architecture, risk frameworks, Greeks behavior, execution latency, drawdown management, and backtesting pitfalls openly — without publishing secret entry triggers, exact parameter grids, or live proprietary code.',
    },
    {
      q: 'How does Options Terminal protect broker API keys?',
      a: 'Keys never leave your device to a third-party cloud. Requests run through your local 127.0.0.1 proxy, optional browser storage encrypts credentials with AES-GCM 256-bit (PBKDF2-SHA256, 310,000 rounds), and PINs, MPINs, and TOTP secrets are memory-only per session.',
    },
    {
      q: 'Can you build a custom algo or research tool for my trading setup?',
      a: 'Yes. Through Custom Algo Engineering we collaborate with disciplined retail traders, desks, and HNI investors to scope, backtest, build, and instrument custom execution workflows, dashboards, and risk guardrails.',
    },
    {
      q: 'What markets and instruments do you cover?',
      a: 'We focus deeply on Indian equity and derivatives markets: NIFTY, BANKNIFTY, SENSEX, FINNIFTY, MIDCPNIFTY, BANKEX, 219 NSE F&O stocks, and MCX futures specs.',
    },
    {
      q: 'How do I get early access to PK AlgoDesk Options Terminal?',
      a: 'Join the Early Access Waitlist on /options-terminal or /connect. We onboard users in batches with setup guidance and sample-data walkthroughs first.',
    },
  ],
  nav: [
    { label: 'Algo Stack', href: '/algo-stack' },
    { label: 'Research', href: '/research' },
    { label: 'Learn', href: '/learn' },
    { label: 'About', href: '/about' },
  ],
  productMenu: [
    {
      title: 'Options Terminal',
      desc: 'Local-first 30-route Indian F&O analytics, GEX, strategy builder & backtester.',
      href: '/options-terminal',
      badge: 'Flagship',
      icon: '/brand/ot-logo-dark.png',
    },
    {
      title: 'Algo Stack',
      desc: 'In-house options, indicator & futures quant models with transparent reports.',
      href: '/algo-stack',
      badge: 'Quant',
      icon: '/brand/algo-stack-icon.png',
    },
    {
      title: 'Custom Algo Engineering',
      desc: 'Bespoke quant systems, static-IP execution & dashboards for retail and HNIs.',
      href: '/custom-algos',
      badge: 'Service',
      icon: '/brand/pk-algodesk-grid.png',
    },
    {
      title: 'Product Roadmap',
      desc: 'Desktop companion app, mobile alerts app & hosted web terminal chapters.',
      href: '/roadmap',
      badge: 'Future',
      icon: '/brand/pk-algodesk-grid.png',
    },
  ],
};
