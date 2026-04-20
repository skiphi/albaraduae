const items = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 16V8h11l3 4h4v4M3 16h18" />
        <circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" />
      </svg>
    ),
    title: 'Next-day UAE dispatch',
    desc: 'In-stock SKUs ship the same business day from Sharjah.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2L4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: 'Authorized distributor',
    desc: 'Genuine, warrantied parts from 17+ global manufacturers.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: '2-hour quote SLA',
    desc: 'Formal quotes returned within 2 business hours, every time.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 11.5A8.38 8.38 0 0112.5 20 8.5 8.5 0 014 11.5 8.38 8.38 0 0112.5 3a8.5 8.5 0 018.5 8.5z" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path d="M9 9h.01M15 9h.01" />
      </svg>
    ),
    title: 'Human technical support',
    desc: 'Spec-matching, CAD drawings, installation guidance included.',
  },
];

export function ServiceStrip() {
  return (
    <section className="container-x section pb-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {items.map((it) => (
          <div key={it.title} className="card px-4 py-4 flex items-start gap-3 hover:border-brand-200 transition">
            <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-600 grid place-items-center shrink-0">
              {it.icon}
            </div>
            <div className="min-w-0">
              <div className="font-display text-[14px] font-bold text-ink-900 leading-tight">{it.title}</div>
              <div className="text-[11px] text-ink-500 mt-0.5 leading-snug">{it.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
