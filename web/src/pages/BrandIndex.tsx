import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { brands } from '@/data/brands';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

export function BrandIndex() {
  const rootRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => { gsap.from('.brand-row', { y: 20, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' }); },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="bg-hero-mint">
        <div className="container-x section py-10 lg:py-14">
          <div className="max-w-3xl">
            <div className="text-[11px] font-bold tracking-widest text-brand-600 mb-3">OUR PARTNERS</div>
            <h1 className="font-display text-display-xl text-ink-900">
              Authorized distributor of the <span className="text-brand-600">world's best.</span>
            </h1>
            <p className="mt-4 text-ink-600 max-w-2xl">
              Barad Atlanta represents 17+ global manufacturers across refrigeration, cold storage, and industrial cooling. Genuine, warrantied, and supported from Sharjah.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x section py-10">
        <div className="grid gap-3">
          {brands.map((b, i) => (
            <Link
              to={`/brands/${b.slug}`}
              key={b.slug}
              className="brand-row group grid grid-cols-[120px_1fr_auto] md:grid-cols-[160px_1fr_auto] items-center gap-6 p-5 md:p-6 rounded-xl bg-white border border-ink-100 hover:border-brand-300 hover:shadow-card-hover transition-all"
            >
              <div className="w-full aspect-[5/3] bg-cloud rounded-lg grid place-items-center p-3">
                <img src={asset(b.logo)} alt={b.name} className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition" />
              </div>
              <div>
                <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mb-1">
                  <span className="text-[11px] font-mono text-ink-400">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="font-display text-xl lg:text-2xl font-bold text-ink-900">{b.name}</h2>
                  <span className="text-[11px] font-bold tracking-wider text-brand-600 uppercase">{b.country} · Since {b.since}</span>
                </div>
                <p className="text-ink-600 text-sm line-clamp-2 max-w-2xl">{b.description}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {b.specialties.map((s) => (<span key={s} className="chip">{s}</span>))}
                </div>
              </div>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-ink-300 group-hover:text-brand-600 group-hover:rotate-45 transition hidden sm:block">
                <path d="M7 17L17 7M17 7H9M17 7V15" />
              </svg>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
