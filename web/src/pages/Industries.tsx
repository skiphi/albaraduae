import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { industries } from '@/data/industries';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

const details = {
  fmcg: { products: ['Reach-in hinges', 'Sliding door sets', 'PVC strip curtains', 'Door closers'], image: 'photos/banner-1-1.webp' },
  pharma: { products: ['Stainless hinges', 'Magnetic gaskets', 'Validated door systems', 'Pressure relief valves'], image: 'photos/banner1-1-1.webp' },
  supermarkets: { products: ['Reach-in latches', 'Heating frames', 'Shelving systems', 'Replacement gaskets'], image: 'photos/banner1-1-2.webp' },
  logistics: { products: ['Truck body hinges', 'Reefer hardware', 'Heavy-duty latches', 'Corner bumpers'], image: 'photos/banner1.webp' },
};

export function Industries() {
  const rootRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from('.ind-block', { y: 30, opacity: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 80%', once: true } });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <section className="bg-hero-mint">
        <div className="container-x section py-12 lg:py-16">
          <div className="text-[11px] font-bold tracking-widest text-brand-600 mb-3">INDUSTRIES</div>
          <h1 className="font-display text-display-xl text-ink-900 max-w-4xl">
            Built for the businesses that <span className="text-brand-600">can't go warm.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-700">
            From vaccine storage to frozen food logistics, our catalog is organized around the environments you operate in every day.
          </p>
        </div>
      </section>

      <section className="container-x section py-10 space-y-5">
        {industries.map((ind, i) => {
          const d = details[ind.slug as keyof typeof details];
          const reverse = i % 2 === 1;
          return (
            <div key={ind.slug} className="ind-block grid lg:grid-cols-2 gap-5 items-center p-4 lg:p-5 rounded-2xl bg-white border border-ink-100">
              <div className={`relative aspect-[4/3] rounded-xl overflow-hidden ${reverse ? 'lg:order-2' : ''}`}>
                <img src={asset(d.image)} alt={ind.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 chip bg-white/90 backdrop-blur">{ind.name}</div>
              </div>
              <div className="p-4 lg:p-6">
                <div className="text-[11px] font-mono text-brand-600 mb-2">{String(i + 1).padStart(2, '0')} / {industries.length}</div>
                <h2 className="font-display text-display-md text-ink-900">{ind.headline}</h2>
                <p className="mt-3 text-ink-600">{ind.description}</p>
                <div className="mt-5">
                  <div className="text-[10px] uppercase tracking-wider font-bold text-ink-500 mb-2">Typical products</div>
                  <div className="flex flex-wrap gap-2">{d.products.map((p) => (<span key={p} className="chip">{p}</span>))}</div>
                </div>
                <div className="mt-6 flex gap-3">
                  <Link to="/shop" className="btn-primary">Browse Catalog</Link>
                  <Link to="/contact" className="btn-outline">Get Advice</Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
