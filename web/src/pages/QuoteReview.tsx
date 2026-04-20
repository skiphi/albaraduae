import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuote } from '@/store/quote';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

const schema = z.object({
  name: z.string().min(2),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  notes: z.string().optional(),
});
type Form = z.infer<typeof schema>;

export function QuoteReview() {
  const { items, setQty, remove, clear } = useQuote();
  const rootRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  useGSAP(
    () => {
      gsap.from('.qr-hero > *', { y: 20, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' });
      gsap.from('.qr-item', { y: 16, opacity: 0, stagger: 0.04, duration: 0.4, ease: 'power3.out', delay: 0.1 });
    },
    { scope: rootRef }
  );

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const onSubmit = async (_data: Form) => {
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    clear();
  };

  if (sent) {
    return (
      <div className="container-x section py-20 text-center">
        <div className="mx-auto w-20 h-20 rounded-full bg-brand-50 grid place-items-center mb-5">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1E3FA8" strokeWidth="2"><path d="M5 12l5 5L20 7" /></svg>
        </div>
        <h1 className="font-display text-display-lg text-ink-900">Quote requested.</h1>
        <p className="mt-3 text-ink-600 max-w-lg mx-auto">
          Your request has been logged. A member of our sales team will return a formal quote with pricing, lead time, and technical sheets within 2 business hours.
        </p>
        <Link to="/shop" className="btn-outline mt-6 inline-flex">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div ref={rootRef}>
      <section className="bg-cloud border-b border-ink-100">
        <div className="container-x section py-6 qr-hero">
          <div className="text-[11px] font-bold tracking-widest text-brand-600 mb-2">QUOTE REVIEW</div>
          <h1 className="font-display text-display-lg text-ink-900">Review. Submit. <span className="text-brand-600">Dispatched tomorrow.</span></h1>
          <p className="mt-3 text-ink-600 max-w-2xl">
            Confirm quantities below and share your details. Final pricing and lead times are confirmed by our sales team within 2 business hours.
          </p>
        </div>
      </section>

      <section className="container-x section py-8">
        {items.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="font-display text-xl font-bold text-ink-900 mb-2">Your quote list is empty</div>
            <p className="text-ink-500 mb-5">Add items from the catalog to request a bulk quote.</p>
            <Link to="/shop" className="btn-brand">Browse Catalog</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_400px] gap-6">
            <div className="space-y-2.5">
              {items.map((item) => (
                <div key={item.id} className="qr-item grid grid-cols-[80px_1fr_auto] md:grid-cols-[96px_1fr_auto] gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-white border border-ink-100 items-center">
                  <div className="w-full aspect-square rounded-lg overflow-hidden bg-ink-50">
                    <img src={asset(item.image)} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-ink-400 mb-0.5">{item.sku}</div>
                    <Link to={`/product/${item.slug}`} className="font-display text-sm font-bold text-ink-900 hover:text-brand-600 line-clamp-2 transition leading-snug">
                      {item.name}
                    </Link>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center border border-ink-200 rounded-full overflow-hidden">
                        <button onClick={() => setQty(item.id, item.quantity - 1)} className="w-8 h-8 text-ink-700 hover:bg-ink-50">−</button>
                        <span className="w-9 text-center text-sm font-semibold">{item.quantity}</span>
                        <button onClick={() => setQty(item.id, item.quantity + 1)} className="w-8 h-8 text-ink-700 hover:bg-ink-50">+</button>
                      </div>
                      <button onClick={() => remove(item.id)} className="text-[11px] text-ink-400 hover:text-accent-600 transition">Remove</button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-base font-bold text-ink-900">AED {(item.price * item.quantity).toLocaleString()}</div>
                    <div className="text-[10px] text-ink-500">AED {item.price} × {item.quantity}</div>
                  </div>
                </div>
              ))}
              <div className="flex justify-end pt-2">
                <button onClick={clear} className="text-[11px] text-ink-400 hover:text-accent-600 transition">Clear all items</button>
              </div>
            </div>

            <aside className="lg:sticky lg:top-[170px] lg:self-start space-y-3">
              <div className="card p-5">
                <div className="text-[11px] uppercase tracking-wider font-bold text-brand-600 mb-3">Summary</div>
                <div className="flex justify-between py-2 border-b border-ink-100 text-sm">
                  <span className="text-ink-500">Items</span>
                  <span className="text-ink-900 font-semibold">{items.reduce((s, i) => s + i.quantity, 0)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-ink-100 text-sm">
                  <span className="text-ink-500">Est. subtotal</span>
                  <span className="text-ink-900 font-semibold">AED {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-ink-500">Delivery</span>
                  <span className="text-ink-800">Confirmed on quote</span>
                </div>
                <div className="mt-3 text-[11px] text-ink-500 leading-relaxed">
                  Final pricing including VAT, volume discount, and delivery will be confirmed by our team.
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="card p-5 space-y-3">
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-1.5 block">Full name</label>
                  <input {...register('name')} className="input-base" placeholder="Your name" />
                  {errors.name && <div className="text-[11px] text-accent-600 mt-1">Required</div>}
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-1.5 block">Company</label>
                  <input {...register('company')} className="input-base" placeholder="Company name" />
                  {errors.company && <div className="text-[11px] text-accent-600 mt-1">Required</div>}
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-1.5 block">Email</label>
                  <input type="email" {...register('email')} className="input-base" placeholder="you@company.ae" />
                  {errors.email && <div className="text-[11px] text-accent-600 mt-1">Valid email required</div>}
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-1.5 block">Phone (optional)</label>
                  <input {...register('phone')} className="input-base" placeholder="+971 …" />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-1.5 block">Notes</label>
                  <textarea {...register('notes')} rows={3} className="input-base resize-none" placeholder="Delivery address, urgency, specific compatibility…" />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                  {isSubmitting ? 'Submitting…' : 'Submit Quote Request'}
                </button>
              </form>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
