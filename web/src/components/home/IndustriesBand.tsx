import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { industries } from '@/data/industries';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

const imgs = {
  fmcg: 'photos/banner-1-1.webp',
  pharma: 'photos/banner1-1-1.webp',
  supermarkets: 'photos/banner1-1-2.webp',
  logistics: 'photos/banner1.webp',
};

export function IndustriesBand() {
  const rootRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from('.ind-tile', {
        y: 24,
        opacity: 0,
        stagger: 0.06,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 85%', once: true },
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="container-x section py-8">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="font-display text-display-md text-ink-900">Industries we serve</h2>
          <p className="text-sm text-ink-500 mt-1">From retail to pharma — wherever temperature matters.</p>
        </div>
        <Link to="/industries" className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 link-underline">
          Learn more
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {industries.map((ind) => (
          <Link
            key={ind.slug}
            to="/industries"
            className="ind-tile group relative overflow-hidden rounded-2xl aspect-[4/5] bg-white border border-ink-100 hover:border-brand-300 hover:shadow-card-hover transition-all"
          >
            <img
              src={asset(imgs[ind.slug as keyof typeof imgs])}
              alt=""
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="text-[10px] font-bold uppercase tracking-wider text-mint mb-1">{ind.name}</div>
              <div className="font-display text-base md:text-lg font-bold leading-tight">{ind.headline}</div>
              <div className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/90 group-hover:text-white transition">
                Explore
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
