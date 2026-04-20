import { useMemo, useRef, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getProduct, products } from '@/data/products';
import { getBrand } from '@/data/brands';
import { getCategory } from '@/data/categories';
import { useQuote } from '@/store/quote';
import { ProductCard } from '@/components/ProductCard';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

export function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug || '');
  const rootRef = useRef<HTMLDivElement>(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'specs' | 'compat' | 'app'>('specs');
  const add = useQuote((s) => s.add);
  const open = useQuote((s) => s.open);

  const related = useMemo(
    () => (product ? products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4) : []),
    [product]
  );

  useGSAP(
    () => {
      if (!product) return;
      gsap.from('.pd-image', { scale: 0.97, opacity: 0, duration: 0.6, ease: 'power3.out' });
      gsap.from('.pd-panel > *', { y: 16, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out', delay: 0.1 });
    },
    { scope: rootRef, dependencies: [slug] }
  );

  if (!product) return <Navigate to="/shop" replace />;

  const brand = getBrand(product.brand);
  const category = getCategory(product.category);

  return (
    <div ref={rootRef}>
      <section className="bg-cloud border-b border-ink-100">
        <div className="container-x section py-4">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-ink-500">
            <Link to="/" className="hover:text-brand-600">Home</Link><span>/</span>
            <Link to="/shop" className="hover:text-brand-600">Shop</Link>
            {category && (<><span>/</span><Link to={`/shop/${category.slug}`} className="hover:text-brand-600">{category.name}</Link></>)}
            <span>/</span>
            <span className="text-ink-800 truncate max-w-[260px]">{product.name}</span>
          </div>
        </div>
      </section>

      <section className="container-x section py-8">
        <div className="grid lg:grid-cols-[1fr_440px] gap-8 lg:gap-12">
          <div>
            <div className="pd-image relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-ink-100 group">
              <img src={asset(product.image)} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              {product.badge && (
                <span className={`absolute top-4 left-4 badge ${product.badge === 'BEST SELLER' ? 'badge-red' : product.badge === 'NEW' ? 'badge-green' : 'badge-blue'}`}>
                  {product.badge}
                </span>
              )}
            </div>

            <div className="mt-8 card p-6">
              <div className="flex flex-wrap gap-4 border-b border-ink-100 mb-5">
                {[
                  { k: 'specs', label: 'Technical Specs' },
                  { k: 'compat', label: 'Compatibility' },
                  { k: 'app', label: 'Applications' },
                ].map((t) => (
                  <button
                    key={t.k}
                    onClick={() => setTab(t.k as typeof tab)}
                    className={`relative pb-3 text-[13px] font-semibold transition ${tab === t.k ? 'text-brand-600' : 'text-ink-500 hover:text-ink-900'}`}
                  >
                    {t.label}
                    {tab === t.k && <span className="absolute left-0 right-0 -bottom-px h-[3px] bg-brand-600 rounded-t" />}
                  </button>
                ))}
              </div>

              {tab === 'specs' && (
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-0">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5 border-b border-ink-100 last:border-0">
                      <span className="text-[12px] text-ink-500">{k}</span>
                      <span className="text-[13px] font-semibold text-ink-900 text-right">{v}</span>
                    </div>
                  ))}
                  <div className="flex justify-between gap-4 py-2.5 border-b border-ink-100 last:border-0">
                    <span className="text-[12px] text-ink-500">Materials</span>
                    <span className="text-[13px] font-semibold text-ink-900 text-right">{product.materials.join(', ')}</span>
                  </div>
                </div>
              )}
              {tab === 'compat' && (
                <div className="space-y-2">
                  {product.compatibility.map((c) => (
                    <div key={c} className="flex items-center gap-3 p-3 rounded-lg bg-cloud">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M8 12l3 3 5-6" /></svg>
                      <span className="text-sm text-ink-800">{c}</span>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'app' && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {product.applications.map((a) => (
                    <div key={a} className="p-4 rounded-lg bg-cloud">
                      <div className="text-[10px] uppercase tracking-wider font-bold text-brand-600 mb-1">Designed for</div>
                      <div className="font-display text-base font-bold text-ink-900">{a}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <aside className="pd-panel space-y-4 lg:sticky lg:top-[170px] lg:self-start">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-mono text-ink-400">{product.sku}</span>
                {brand && (
                  <><span className="text-ink-300">·</span>
                  <Link to={`/brands/${brand.slug}`} className="text-[11px] uppercase tracking-wider font-bold text-brand-600">{brand.name}</Link></>
                )}
              </div>
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-ink-900 leading-tight">{product.name}</h1>
              <p className="mt-3 text-sm text-ink-600 leading-relaxed">{product.shortDesc}</p>

              <div className="mt-5 p-4 rounded-lg bg-cloud">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-ink-900">AED {product.price.toLocaleString()}</span>
                  <span className="text-xs text-ink-500">/ unit</span>
                </div>
                <div className="text-[11px] text-ok font-semibold mt-1 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ok" />
                  {product.leadTime}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div className="inline-flex items-center border border-ink-200 rounded-full overflow-hidden">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 text-ink-700 hover:bg-ink-50">−</button>
                  <span className="w-12 text-center text-sm font-semibold">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="w-10 h-10 text-ink-700 hover:bg-ink-50">+</button>
                </div>
                <button onClick={() => { add(product, qty); open(); }} className="btn-primary flex-1">
                  Add to Quote
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 text-[11px] text-ink-500">
                {[{ l: 'Warranty', v: '12 mo' }, { l: 'Returns', v: '14 days' }, { l: 'Support', v: '24/7' }].map((t) => (
                  <div key={t.l} className="p-3 rounded-lg bg-cloud text-center">
                    <div className="font-display text-sm font-bold text-ink-900">{t.v}</div>
                    <div className="mt-0.5">{t.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <div className="text-[11px] uppercase tracking-wider font-bold text-brand-600 mb-3">Technical downloads</div>
              {['Spec sheet (PDF)', 'Installation guide', 'CAD drawing'].map((d) => (
                <button key={d} className="w-full flex items-center justify-between py-2.5 border-b border-ink-100 last:border-0 text-sm text-ink-800 hover:text-brand-600 transition text-left">
                  <span className="flex items-center gap-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" /><path d="M14 2v6h6" /></svg>
                    {d}
                  </span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x section py-10">
          <div className="flex items-end justify-between mb-5">
            <h2 className="font-display text-display-md text-ink-900">Related products</h2>
            {category && <Link to={`/shop/${category.slug}`} className="text-sm font-semibold text-brand-600 hover:text-brand-700 link-underline">View all →</Link>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((p) => (<ProductCard key={p.id} product={p} />))}
          </div>
        </section>
      )}
    </div>
  );
}
