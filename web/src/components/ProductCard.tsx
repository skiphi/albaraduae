import { Link } from 'react-router-dom';
import type { Product } from '@/data/products';
import { useQuote } from '@/store/quote';
import { asset } from '@/lib/asset';

export function ProductCard({ product: p }: { product: Product }) {
  const add = useQuote((s) => s.add);
  const open = useQuote((s) => s.open);
  return (
    <article data-product-id={p.id} className="product-card group relative bg-white border border-ink-100 rounded-xl overflow-hidden hover:border-brand-300 hover:shadow-card-hover transition-all">
      <Link to={`/product/${p.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-50">
          <img src={asset(p.image)} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          {p.badge && (
            <span className={`absolute top-3 left-3 badge ${p.badge === 'BEST SELLER' ? 'badge-red' : p.badge === 'NEW' ? 'badge-green' : 'badge-blue'}`}>
              {p.badge}
            </span>
          )}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white rounded-full px-2.5 py-1 shadow-card">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            <span className="text-[10px] font-semibold text-ink-700">In stock</span>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono text-ink-400">{p.sku}</span>
            <span className="text-[10px] font-semibold text-brand-600 uppercase tracking-wider">{p.brand}</span>
          </div>
          <h3 className="font-display text-[14px] font-bold text-ink-900 line-clamp-2 leading-snug group-hover:text-brand-600 transition">{p.name}</h3>
          <p className="text-[11px] text-ink-500 mt-1 line-clamp-2">{p.shortDesc}</p>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <div className="font-display text-lg font-bold text-ink-900">AED {p.price.toLocaleString()}</div>
              <div className="text-[10px] text-ink-500">/ unit</div>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                add(p);
                open();
              }}
              aria-label="Add to quote"
              className="h-9 px-3 rounded-full bg-brand-50 text-brand-600 hover:bg-brand-600 hover:text-white transition inline-flex items-center gap-1.5 text-[12px] font-semibold"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
              Add
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
