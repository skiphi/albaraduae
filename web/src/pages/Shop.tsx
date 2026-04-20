import { useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { gsap, useGSAP } from '@/lib/gsap';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';

export function Shop() {
  const { category } = useParams();
  const [brandFilter, setBrandFilter] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('featured');
  const gridRef = useRef<HTMLDivElement>(null);

  const cat = category ? categories.find((c) => c.slug === category) : null;

  const list = useMemo(() => {
    let out = [...products];
    if (category) out = out.filter((p) => p.category === category);
    if (brandFilter) out = out.filter((p) => p.brand === brandFilter);
    if (query.trim())
      out = out.filter((p) => [p.name, p.sku, p.shortDesc].some((t) => t.toLowerCase().includes(query.toLowerCase())));
    switch (sort) {
      case 'price-asc': out.sort((a, b) => a.price - b.price); break;
      case 'price-desc': out.sort((a, b) => b.price - a.price); break;
      case 'name': out.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: out.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    }
    return out;
  }, [category, brandFilter, query, sort]);

  useGSAP(
    () => {
      gsap.fromTo('.product-card', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, duration: 0.45, ease: 'power3.out' });
    },
    { dependencies: [category, brandFilter, sort, query], scope: gridRef }
  );

  return (
    <>
      {/* Breadcrumb + hero */}
      <section className="bg-cloud border-b border-ink-100">
        <div className="container-x section py-6">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-ink-500 mb-3">
            <Link to="/" className="hover:text-brand-600">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-brand-600">Shop</Link>
            {cat && (<><span>/</span><span className="text-brand-600 font-semibold">{cat.name}</span></>)}
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <h1 className="font-display text-display-lg text-ink-900">
                {cat ? cat.name : 'All Products'}
              </h1>
              <p className="mt-2 text-ink-600 max-w-2xl">
                {cat ? cat.description : 'Filter by category or brand. All items stocked in our Sharjah warehouse or on 3–5 day lead time.'}
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-ink-500">
                <span className="font-bold text-ink-900">{list.length}</span> items
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x section py-8">
        <div className="grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-8">
          <aside className="space-y-4 lg:sticky lg:top-[170px] lg:self-start">
            <div className="card p-5">
              <label className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-2 block">Search</label>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SKU, name, keyword…"
                className="input-base"
              />
            </div>

            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-3">Categories</div>
              <div className="space-y-0.5">
                <Link
                  to="/shop"
                  className={`block px-3 py-2 rounded-lg text-sm transition ${!category ? 'bg-brand-50 text-brand-600 font-semibold' : 'text-ink-700 hover:bg-ink-50'}`}
                >
                  All categories
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/shop/${c.slug}`}
                    className={`block px-3 py-2 rounded-lg text-sm transition ${category === c.slug ? 'bg-brand-50 text-brand-600 font-semibold' : 'text-ink-700 hover:bg-ink-50'}`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-3">Brands</div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setBrandFilter(null)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition ${!brandFilter ? 'bg-brand-600 text-white' : 'border border-ink-200 text-ink-700 hover:border-brand-300'}`}
                >All</button>
                {brands.map((b) => (
                  <button
                    key={b.slug}
                    onClick={() => setBrandFilter(b.slug === brandFilter ? null : b.slug)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition ${brandFilter === b.slug ? 'bg-brand-600 text-white' : 'border border-ink-200 text-ink-700 hover:border-brand-300'}`}
                  >{b.name}</button>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <label className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-2 block">Sort by</label>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input-base">
                <option value="featured">Featured</option>
                <option value="price-asc">Price · low to high</option>
                <option value="price-desc">Price · high to low</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </aside>

          <div ref={gridRef}>
            {list.length === 0 ? (
              <div className="card p-12 text-center">
                <div className="font-display text-xl font-bold text-ink-900 mb-2">Nothing matched</div>
                <p className="text-ink-500">Try removing a filter or clearing your search.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {list.map((p) => (<ProductCard key={p.id} product={p} />))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
