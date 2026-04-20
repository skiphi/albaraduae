import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { trustMetrics } from '@/data/industries';

export function TrustBand() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const counters = rootRef.current!.querySelectorAll<HTMLElement>('.metric-value');
      counters.forEach((el) => {
        const end = parseFloat(el.dataset.value || '0');
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          snap: { v: 1 },
          onUpdate: () => {
            el.textContent = obj.v >= 1000 ? obj.v.toLocaleString() : String(obj.v);
          },
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="container-x section py-8">
      <div className="relative overflow-hidden rounded-2xl bg-brand-gradient text-white px-6 md:px-10 py-8 md:py-10">
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustMetrics.map((m) => (
            <div key={m.label}>
              <div className="font-display text-4xl md:text-5xl font-bold leading-none">
                <span className="metric-value" data-value={m.value}>0</span>
                <span className="text-mint">{m.suffix}</span>
              </div>
              <div className="mt-2 text-[12px] font-medium text-white/80">{m.label}</div>
            </div>
          ))}
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/3" />
      </div>
    </section>
  );
}
