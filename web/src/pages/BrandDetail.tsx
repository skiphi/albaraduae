import { useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getBrand } from '@/data/brands';
import { productsByBrand } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

export function BrandDetail() {
  const { slug } = useParams();
  const brand = getBrand(slug || '');
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.bd-panel > *', { y: 16, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' });
      gsap.from('.bd-product', { y: 20, opacity: 0, stagger: 0.05, duration: 0.5, ease: 'power3.out',
        scrollTrigger: { trigger: '.bd-products', start: 'top 85%', once: true } });
    },
    { scope: rootRef, dependencies: [slug] }
  );

  if (!brand) return <Navigate to="/brands" replace />;
  const items = productsByBrand(brand.slug);

  return (
    <div ref={rootRef}>
      <section className="bg-cloud border-b border-ink-100">
        <div className="container-x section py-4">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-ink-500">
            <Link to="/" className="hover:text-brand-600">Home</Link><span>/</span>
            <Link to="/brands" className="hover:text-brand-600">Brands</Link><span>/</span>
            <span className="text-ink-800 font-semibold">{brand.name}</span>
          </div>
        </div>
      </section>

      <section className="container-x section py-10">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 items-start bd-panel">
          <div className="bg-white rounded-2xl p-8 aspect-[4/3] grid place-items-center border border-ink-100">
            <img src={asset(brand.logo)} alt={brand.name} className="max-w-full max-h-full object-contain" />
          </div>
          <div>
            <div className="text-[11px] font-bold tracking-widest text-brand-600 mb-2">OFFICIAL PARTNER</div>
            <h1 className="font-display text-display-lg text-ink-900">{brand.name}</h1>
            <div className="mt-2 flex flex-wrap gap-3 text-[12px] font-semibold text-brand-600 uppercase tracking-wider">
              <span>{brand.country}</span>
              <span className="text-ink-300">·</span>
              <span>Since {brand.since}</span>
              <span className="text-ink-300">·</span>
              <span>{items.length} products stocked</span>
            </div>
            <p className="mt-5 text-lg text-ink-700 leading-relaxed max-w-2xl">{brand.tagline}</p>
            <p className="mt-3 text-ink-600 leading-relaxed max-w-2xl">{brand.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {brand.specialties.map((s) => (<span key={s} className="chip">{s}</span>))}
            </div>
          </div>
        </div>
      </section>

      <section className="bd-products container-x section pb-14">
        <div className="flex items-end justify-between mb-5">
          <h2 className="font-display text-display-md text-ink-900">{brand.name} catalog</h2>
          <span className="text-sm text-ink-500 font-semibold">{items.length} items</span>
        </div>
        {items.length === 0 ? (
          <div className="card p-10 text-center">
            <div className="font-display text-xl font-bold text-ink-900 mb-2">Coming to the catalog</div>
            <p className="text-ink-500">We stock {brand.name} products on request — contact sales for lead time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((p) => (<div className="bd-product" key={p.id}><ProductCard product={p} /></div>))}
          </div>
        )}
      </section>
    </div>
  );
}
