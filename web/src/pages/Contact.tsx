import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { gsap, useGSAP } from '@/lib/gsap';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  company: z.string().min(1, 'Company required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  topic: z.enum(['quote', 'support', 'partnership', 'other']),
  message: z.string().min(10, 'Tell us a bit more'),
});
type Form = z.infer<typeof schema>;

export function Contact() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { topic: 'quote' },
  });

  useGSAP(
    () => {
      gsap.from('.ct-hero > *', { y: 20, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' });
      gsap.from('.ct-col', { y: 24, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'power3.out', delay: 0.1 });
    },
    { scope: rootRef }
  );

  const onSubmit = async (_data: Form) => {
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
  };

  return (
    <div ref={rootRef}>
      <section className="bg-hero-mint">
        <div className="container-x section py-12 ct-hero">
          <div className="text-[11px] font-bold tracking-widest text-brand-600 mb-3">CONTACT</div>
          <h1 className="font-display text-display-xl text-ink-900 max-w-3xl">
            Let's get your order <span className="text-brand-600">moving.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-700">
            Share what you need — we'll come back within 2 business hours with pricing, stock, and technical confirmation.
          </p>
        </div>
      </section>

      <section className="container-x section py-10">
        <div className="grid lg:grid-cols-[1fr_380px] gap-6 lg:gap-8 items-start">
          <div className="ct-col card p-6 lg:p-8">
            {sent ? (
              <div className="py-12 text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-brand-50 grid place-items-center mb-4">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1E3FA8" strokeWidth="2"><path d="M5 12l5 5L20 7" /></svg>
                </div>
                <div className="font-display text-2xl font-bold text-ink-900">Message received.</div>
                <p className="mt-2 text-ink-600 max-w-sm mx-auto">
                  A member of our team will reach out within 2 business hours. For urgent requests, call or WhatsApp us.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full name" error={errors.name?.message}>
                    <input {...register('name')} className="input-base" placeholder="Jane Al Rashid" />
                  </Field>
                  <Field label="Company" error={errors.company?.message}>
                    <input {...register('company')} className="input-base" placeholder="Acme Cold Storage LLC" />
                  </Field>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email" error={errors.email?.message}>
                    <input type="email" {...register('email')} className="input-base" placeholder="you@company.ae" />
                  </Field>
                  <Field label="Phone (optional)" error={errors.phone?.message}>
                    <input {...register('phone')} className="input-base" placeholder="+971 …" />
                  </Field>
                </div>
                <Field label="Topic">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['quote', 'support', 'partnership', 'other'] as const).map((t) => (
                      <label key={t} className="cursor-pointer">
                        <input type="radio" value={t} {...register('topic')} className="peer sr-only" />
                        <span className="block px-3 py-2.5 rounded-lg border border-ink-200 text-[12px] font-semibold uppercase tracking-wider text-center text-ink-600 peer-checked:bg-brand-600 peer-checked:text-white peer-checked:border-brand-600 transition">
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </Field>
                <Field label="Message" error={errors.message?.message}>
                  <textarea {...register('message')} rows={6} className="input-base resize-none" placeholder="Share SKUs, quantities, or a technical question…" />
                </Field>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                  {isSubmitting ? 'Sending…' : 'Send Message'}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </button>
              </form>
            )}
          </div>

          <aside className="ct-col space-y-3">
            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-brand-600 mb-2">Headquarters</div>
              <div className="font-display text-lg font-bold text-ink-900">Sharjah, UAE</div>
              <div className="text-sm text-ink-600 mt-1">Industrial Area 11<br />Post Box 61975<br />Sharjah, UAE</div>
            </div>
            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-brand-600 mb-2">Get in touch</div>
              {[
                { l: 'Phone', v: '+971 6 544 3301' },
                { l: 'Phone 2', v: '+971 6 577 1433' },
                { l: 'Sales', v: 'sales@albaraduae.com' },
                { l: 'Info', v: 'info@albaraduae.com' },
              ].map((r) => (
                <div key={r.l} className="flex justify-between gap-4 py-2.5 border-b border-ink-100 last:border-0 text-sm">
                  <span className="text-ink-500">{r.l}</span>
                  <span className="text-ink-900 font-semibold text-right">{r.v}</span>
                </div>
              ))}
            </div>
            <div className="card p-5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-brand-600 mb-2">Hours</div>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between"><span className="text-ink-500">Sat – Thu</span><span className="text-ink-900 font-semibold">08:00 – 18:00</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Friday</span><span className="text-ink-900 font-semibold">Closed</span></div>
              </div>
            </div>
            <a
              href="https://wa.me/97150XXXXXXX" target="_blank" rel="noreferrer"
              className="card p-5 hover:border-brand-300 transition block"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#25D366] text-white grid place-items-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-display font-bold text-ink-900">WhatsApp us directly</div>
                  <div className="text-xs text-ink-500">Usually respond within 30 minutes</div>
                </div>
              </div>
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-wider font-bold text-ink-500 mb-1.5 block">{label}</span>
      {children}
      {error && <span className="text-[11px] text-accent-600 mt-1 block">{error}</span>}
    </label>
  );
}
