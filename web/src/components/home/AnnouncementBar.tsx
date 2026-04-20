const pills = [
  'Free UAE delivery on orders above AED 1,000',
  'Next-day dispatch from Sharjah',
  'Authorized distributor · genuine parts only',
  'Bulk quote response within 2 business hours',
  '15+ years in cold chain · 2,500+ SKUs stocked',
];

export function AnnouncementBar() {
  return (
    <section className="bg-ink-900 text-white py-2.5 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...pills, ...pills, ...pills].map((p, i) => (
          <span key={i} className="mx-6 text-[12px] inline-flex items-center gap-6 text-white/90">
            <span className="text-mint">✦</span>
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}
