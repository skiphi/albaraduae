import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useQuote } from '@/store/quote';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

export function QuoteDrawer() {
  const { items, isOpen, close, remove, setQty } = useQuote();
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!panelRef.current || !backdropRef.current) return;
      if (isOpen) {
        gsap.to(backdropRef.current, { autoAlpha: 1, duration: 0.2 });
        gsap.to(panelRef.current, { xPercent: 0, duration: 0.4, ease: 'power3.out' });
        gsap.from('.drawer-item', {
          x: 30,
          opacity: 0,
          stagger: 0.04,
          duration: 0.35,
          ease: 'power3.out',
          delay: 0.1,
        });
      } else {
        gsap.to(panelRef.current, { xPercent: 100, duration: 0.3, ease: 'power3.in' });
        gsap.to(backdropRef.current, { autoAlpha: 0, duration: 0.2, delay: 0.05 });
      }
    },
    { dependencies: [isOpen] }
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none">
      <div
        ref={backdropRef}
        onClick={close}
        className="absolute inset-0 bg-ink-900/50 opacity-0 invisible pointer-events-auto"
      />
      <div
        ref={panelRef}
        className="absolute right-0 top-0 h-full w-full md:w-[440px] bg-white pointer-events-auto flex flex-col shadow-pop"
        style={{ transform: 'translateX(100%)' }}
      >
        <div className="px-6 py-5 border-b border-ink-100 flex items-center justify-between bg-white">
          <div>
            <div className="font-display text-lg font-bold text-ink-900">Your Quote</div>
            <div className="text-[11px] text-ink-500">
              {totalQty} {totalQty === 1 ? 'item' : 'items'}
            </div>
          </div>
          <button
            onClick={close}
            className="h-9 w-9 rounded-full bg-ink-50 hover:bg-ink-100 grid place-items-center text-ink-600 transition"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 bg-cloud">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-brand-50 grid place-items-center mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E3FA8" strokeWidth="1.8">
                  <path d="M3 6h18l-2 12H5z" />
                </svg>
              </div>
              <div className="font-display text-lg text-ink-900 mb-1">Your quote is empty</div>
              <div className="text-sm text-ink-500 max-w-xs mb-5">
                Add products to build a bulk quote — we'll respond within 2 business hours.
              </div>
              <Link to="/shop" onClick={close} className="btn-brand">
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {items.map((item) => (
                <div key={item.id} className="drawer-item flex gap-3 p-3 rounded-xl bg-white border border-ink-100">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-ink-50 shrink-0">
                    <img src={asset(item.image)} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={close}
                      className="text-[13px] font-semibold text-ink-900 hover:text-brand-600 line-clamp-2 transition leading-snug"
                    >
                      {item.name}
                    </Link>
                    <div className="text-[11px] text-ink-500 mt-0.5">
                      {item.sku} · AED {item.price}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center border border-ink-200 rounded-full overflow-hidden">
                        <button onClick={() => setQty(item.id, item.quantity - 1)} className="w-7 h-7 text-ink-700 hover:bg-ink-50">−</button>
                        <span className="w-8 text-center text-sm text-ink-900">{item.quantity}</span>
                        <button onClick={() => setQty(item.id, item.quantity + 1)} className="w-7 h-7 text-ink-700 hover:bg-ink-50">+</button>
                      </div>
                      <button onClick={() => remove(item.id)} className="ml-auto text-[11px] text-ink-400 hover:text-accent-600 transition">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-ink-100 bg-white">
            <div className="flex justify-between items-baseline mb-4">
              <span className="text-[12px] text-ink-500">Est. subtotal</span>
              <span className="font-display text-2xl font-bold text-ink-900">AED {total.toLocaleString()}</span>
            </div>
            <Link to="/quote" onClick={close} className="btn-primary w-full">
              Request Formal Quote
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </Link>
            <div className="text-[11px] text-ink-500 text-center mt-2.5">
              Final pricing confirmed by our sales team within 2 business hours
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
