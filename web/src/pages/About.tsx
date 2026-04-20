import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '@/lib/gsap';
import { trustMetrics } from '@/data/industries';

const timeline = [
  { year: 2010, title: 'Founded in Sharjah', desc: 'Barad Atlanta Trading LLC established to serve the UAE cold chain market.' },
  { year: 2013, title: 'First exclusive partnerships', desc: 'Authorized distribution agreements with leading European brands signed.' },
  { year: 2017, title: 'Warehouse expansion', desc: 'Industrial Area 11 facility scaled to 2,500+ SKUs in stock.' },
  { year: 2021, title: 'Regional reach', desc: 'Sales coverage extended across GCC — Saudi Arabia, Oman, Kuwait, Qatar, Bahrain.' },
  { year: 2024, title: 'Technical support center', desc: 'In-house team for spec matching, CAD support, and installation guidance.' },
  { year: 2026, title: 'Digital catalog live', desc: 'Full online catalog with real-time stock and next-day dispatch.' },
];

export function About() {
  const rootRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from('.ab-hero > *', { y: 20, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' });
      gsap.from('.tl-row', { x: -20, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'power3.out',
        scrollTrigger: { trigger: '.tl', start: 'top 80%', once: true } });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="bg-hero-mint">
        <div className="container-x section py-12 lg:py-16 ab-hero">
          <div className="text-[11px] font-bold tracking-widest text-brand-600 mb-3">ABOUT BARAD</div>
          <h1 className="font-display text-display-xl text-ink-900 max-w-4xl">
            Fifteen years of keeping <span className="text-brand-600">the Gulf cold.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-700 leading-relaxed">
            From a single office in Sharjah in 2010, Barad Atlanta Trading LLC has grown into the region's most trusted source for cold chain, refrigeration, and cold room hardware.
          </p>
        </div>
      </section>

      <section className="container-x section py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trustMetrics.map((m) => (
            <div key={m.label} className="card p-6">
              <div className="font-display text-4xl font-bold text-ink-900">
                {m.value.toLocaleString()}<span className="text-brand-600">{m.suffix}</span>
              </div>
              <div className="mt-2 text-[11px] uppercase tracking-wider font-semibold text-ink-500">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="tl container-x section py-10">
        <div className="max-w-2xl mb-10">
          <div className="text-[11px] font-bold tracking-widest text-brand-600 mb-2">OUR STORY</div>
          <h2 className="font-display text-display-lg text-ink-900">Milestones along the cold chain.</h2>
        </div>

        <div className="relative max-w-3xl">
          <div className="absolute left-[70px] md:left-[110px] top-0 bottom-0 w-px bg-ink-200" />
          {timeline.map((t) => (
            <div key={t.year} className="tl-row grid grid-cols-[80px_1fr] md:grid-cols-[130px_1fr] gap-4 md:gap-8 py-5 relative">
              <div className="relative">
                <span className="font-display text-2xl md:text-3xl font-bold text-ink-900">{t.year}</span>
                <span className="absolute top-2.5 -right-[6px] h-3 w-3 rounded-full bg-brand-600 ring-4 ring-white" />
              </div>
              <div className="pl-6 md:pl-8">
                <div className="font-display text-lg font-bold text-ink-900 mb-1">{t.title}</div>
                <p className="text-sm text-ink-600 max-w-xl">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x section py-10">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { title: 'Genuine parts, backed.', desc: 'Every component traceable to an authorized manufacturer, covered by warranty, and supported by OEM technical literature.' },
            { title: 'Speed you can plan around.', desc: 'Next-business-day dispatch from Sharjah for in-stock items. 3–5 day lead on cut-to-size.' },
            { title: 'Human expertise.', desc: 'Our technical team spec-matches replacements, advises on compatibility, and pulls CAD drawings when you need them.' },
          ].map((c) => (
            <div key={c.title} className="card p-6">
              <div className="font-display text-lg font-bold text-ink-900 mb-2">{c.title}</div>
              <p className="text-sm text-ink-600 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x section py-12">
        <div className="rounded-2xl bg-brand-gradient text-white p-10 md:p-14 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold">Ready to put us to the test?</h2>
          <p className="mt-3 text-white/80 max-w-xl mx-auto">Send us your parts list and we'll reply within 2 business hours with pricing and stock confirmation.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/shop" className="btn-primary">Explore Catalog</Link>
            <Link to="/contact" className="btn-outline bg-white">Contact Sales</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
