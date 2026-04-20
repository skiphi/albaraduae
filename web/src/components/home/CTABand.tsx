import { Link } from 'react-router-dom';

export function CTABand() {
  return (
    <section className="container-x section py-8 pb-14">
      <div className="relative overflow-hidden rounded-2xl bg-ink-900 text-white px-6 md:px-10 py-10 md:py-14">
        <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <div className="text-[11px] font-bold tracking-widest text-mint mb-2">READY WHEN YOU ARE</div>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold leading-tight max-w-2xl">
              Your next order,{' '}
              <span className="text-mint">dispatched tomorrow.</span>
            </h2>
            <p className="mt-3 text-white/70 max-w-xl">
              Send us your shortlist and our team returns a formal quote — pricing, lead time, spec sheets — within 2 business hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary">Start Shopping</Link>
            <Link to="/contact" className="btn-outline bg-white">Talk to Sales</Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-600/30 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent-600/20 blur-3xl translate-y-1/2 -translate-x-1/4" />
      </div>
    </section>
  );
}
