import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '@/data/categories';
import { gsap, useGSAP } from '@/lib/gsap';

export function CategoryGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.cat-head > *', {
        y: 16,
        opacity: 0,
        stagger: 0.06,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 85%', once: true },
      });
      gsap.from('.cat-tile', {
        y: 24,
        opacity: 0,
        stagger: 0.04,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 80%', once: true },
      });
    },
    { scope: rootRef }
  );

  // Hover lift with quickTo for fluid feel
  useEffect(() => {
    const tiles = rootRef.current?.querySelectorAll<HTMLAnchorElement>('.cat-tile');
    if (!tiles) return;
    const cleanups: Array<() => void> = [];
    tiles.forEach((tile) => {
      const icon = tile.querySelector<HTMLElement>('.cat-icon');
      const liftY = gsap.quickTo(tile, 'y', { duration: 0.35, ease: 'power3.out' });
      const on = () => {
        liftY(-4);
        if (icon) gsap.to(icon, { scale: 1.08, duration: 0.4, ease: 'power3.out' });
      };
      const off = () => {
        liftY(0);
        if (icon) gsap.to(icon, { scale: 1, duration: 0.4, ease: 'power3.out' });
      };
      tile.addEventListener('mouseenter', on);
      tile.addEventListener('mouseleave', off);
      cleanups.push(() => {
        tile.removeEventListener('mouseenter', on);
        tile.removeEventListener('mouseleave', off);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section ref={rootRef} className="container-x section py-8">
      <div className="cat-head flex items-end justify-between mb-5">
        <div>
          <h2 className="font-display text-display-md text-ink-900">Shop by category</h2>
          <p className="text-sm text-ink-500 mt-1">Ten categories covering every cold-chain application.</p>
        </div>
        <Link to="/shop" className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition link-underline">
          View all
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
        </Link>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
        {categories.map((c, i) => (
          <Link
            key={c.slug}
            to={`/shop/${c.slug}`}
            className="cat-tile group relative flex flex-col items-center text-center p-4 rounded-xl bg-white border border-ink-100 hover:border-brand-300 transition-colors will-change-transform"
            style={{ transition: 'border-color .3s, box-shadow .3s' }}
          >
            <div className="cat-icon h-20 w-20 rounded-full bg-gradient-to-br from-brand-50 to-mint grid place-items-center mb-3 will-change-transform">
              <div className="h-14 w-14 rounded-full bg-white grid place-items-center text-brand-600 group-hover:text-accent-600 transition-colors">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={c.icon} />
                </svg>
              </div>
            </div>
            <div className="font-display text-[13px] font-bold text-ink-900 leading-tight group-hover:text-brand-600 transition">
              {c.name}
            </div>
            <div className="text-[10px] text-ink-500 mt-1 line-clamp-1">{c.tagline.split('·')[0]}</div>
            {i < 3 && <span className="absolute top-2 right-2 badge badge-red">HOT</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}
