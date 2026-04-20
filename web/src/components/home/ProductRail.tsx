import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '@/lib/gsap';
import { useQuote } from '@/store/quote';
import type { Product } from '@/data/products';
import { asset } from '@/lib/asset';

type Props = {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  products: Product[];
  tint?: 'brand' | 'accent' | 'mint' | 'plain';
};

const tints = {
  brand: 'bg-gradient-to-br from-brand-50 to-white',
  accent: 'bg-gradient-to-br from-[#FEF2F3] to-white',
  mint: 'bg-gradient-to-br from-mint to-white',
  plain: 'bg-white',
};

export function ProductRail({ title, subtitle, viewAllHref = '/shop', products, tint = 'plain' }: Props) {
  const railRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const add = useQuote((s) => s.add);
  const open = useQuote((s) => s.open);
  const [edges, setEdges] = useState({ left: false, right: true });

  const scroll = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  useGSAP(
    () => {
      gsap.from('.rail-head > *', {
        y: 14,
        opacity: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 85%', once: true },
      });
      gsap.from('.rail-card', {
        y: 22,
        opacity: 0,
        stagger: 0.05,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 82%', once: true },
      });
    },
    { scope: rootRef }
  );

  // Track scroll edges for nav button state
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setEdges({ left: scrollLeft > 4, right: scrollLeft + clientWidth < scrollWidth - 4 });
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [products.length]);

  // Hover lift for cards
  useEffect(() => {
    const cards = rootRef.current?.querySelectorAll<HTMLElement>('.rail-card');
    if (!cards) return;
    const cleanups: Array<() => void> = [];
    cards.forEach((card) => {
      const liftY = gsap.quickTo(card, 'y', { duration: 0.35, ease: 'power3.out' });
      const on = () => liftY(-4);
      const off = () => liftY(0);
      card.addEventListener('mouseenter', on);
      card.addEventListener('mouseleave', off);
      cleanups.push(() => {
        card.removeEventListener('mouseenter', on);
        card.removeEventListener('mouseleave', off);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, [products.length]);

  return (
    <section ref={rootRef} className={tints[tint]}>
      <div className="container-x section py-8 lg:py-10">
        <div className="rail-head flex items-end justify-between mb-5 gap-4">
          <div className="min-w-0">
            <h2 className="font-display text-display-md text-ink-900">{title}</h2>
            {subtitle && <p className="text-sm text-ink-500 mt-1">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll(-1)}
              disabled={!edges.left}
              aria-label="Previous"
              className="h-10 w-10 rounded-full bg-white border border-ink-100 text-ink-700 hover:border-brand-500 hover:text-brand-600 transition grid place-items-center disabled:opacity-40 disabled:pointer-events-none"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button
              onClick={() => scroll(1)}
              disabled={!edges.right}
              aria-label="Next"
              className="h-10 w-10 rounded-full bg-white border border-ink-100 text-ink-700 hover:border-brand-500 hover:text-brand-600 transition grid place-items-center disabled:opacity-40 disabled:pointer-events-none"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 6l6 6-6 6" /></svg>
            </button>
            <Link to={viewAllHref} className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition ml-2 link-underline">
              View all
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>

        <div ref={railRef} className="rail-scroll flex gap-4 overflow-x-auto no-scrollbar -mx-4 md:-mx-0 px-4 md:px-0 pb-2">
          {products.map((p) => (
            <article key={p.id} className="rail-card shrink-0 w-[260px] md:w-[280px] group will-change-transform">
              <Link to={`/product/${p.slug}`} className="block bg-white border border-ink-100 rounded-xl overflow-hidden hover:border-brand-300 hover:shadow-card-hover transition-[border-color,box-shadow]">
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
                  <h3 className="font-display text-[14px] font-bold text-ink-900 line-clamp-2 leading-snug group-hover:text-brand-600 transition">
                    {p.name}
                  </h3>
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
          ))}
        </div>
      </div>
    </section>
  );
}
