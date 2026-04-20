import { Link } from 'react-router-dom';
import { asset } from '@/lib/asset';

export function DealBanner() {
  return (
    <section className="container-x section py-6">
      <div className="grid md:grid-cols-3 gap-4">
        <Link
          to="/shop/hinges"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white p-6 md:p-7 md:col-span-2 min-h-[200px]"
        >
          <div className="relative z-10 max-w-sm">
            <div className="text-[11px] font-bold tracking-widest opacity-80 mb-2">FEATURED RANGE</div>
            <div className="font-display text-2xl md:text-3xl font-bold leading-tight">
              Fermod & Kason Hinges
            </div>
            <p className="mt-2 text-sm text-white/80">
              Industry-standard cold-room hinges, in stock for next-day dispatch.
            </p>
            <span className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold bg-white text-brand-700 rounded-full px-4 py-2 group-hover:bg-accent-600 group-hover:text-white transition">
              Shop Hinges
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </span>
          </div>
          <img
            src={asset('photos/banner1.webp')}
            alt=""
            className="absolute right-0 bottom-0 h-full w-auto object-contain opacity-80 group-hover:scale-105 transition-transform"
            loading="lazy"
          />
          <div className="absolute -right-20 -top-20 w-60 h-60 rounded-full bg-white/10 blur-2xl" />
        </Link>
        <Link
          to="/shop/pvc-curtains"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-600 to-accent-700 text-white p-6 min-h-[200px]"
        >
          <div className="relative z-10">
            <div className="text-[11px] font-bold tracking-widest opacity-80 mb-2">CUT-TO-SIZE</div>
            <div className="font-display text-xl md:text-2xl font-bold leading-tight">
              PVC Strip Curtains
            </div>
            <p className="mt-2 text-sm text-white/80">
              Standard & freezer-grade, custom rail widths.
            </p>
            <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold bg-white text-accent-700 rounded-full px-4 py-1.5 group-hover:bg-ink-900 group-hover:text-white transition">
              Configure
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </span>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
        </Link>
      </div>
    </section>
  );
}
