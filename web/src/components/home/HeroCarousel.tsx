import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '@/lib/gsap';
import { asset } from '@/lib/asset';

const slides = [
  {
    eyebrow: 'COLD ROOM HARDWARE',
    title: 'Doors for Food Industry,',
    title2: 'Cold Chain & Supermarkets.',
    sub: 'Authorized distributor of 17+ global brands — next-day dispatch from Sharjah.',
    cta: 'Shop Now',
    href: '/shop',
    image: 'photos/banner1.webp',
    accent: 'from-mint via-mint2 to-brand-50',
  },
  {
    eyebrow: 'FRESH FROM FERMOD · KASON · CASTEL',
    title: 'Built for the businesses',
    title2: "that can't go warm.",
    sub: 'Hinges, latches, gaskets, PVC curtains, heating elements — everything in one place.',
    cta: 'Browse Catalog',
    href: '/shop',
    image: 'photos/banner-1-1.webp',
    accent: 'from-brand-50 via-mint to-mint2',
  },
  {
    eyebrow: 'BULK ORDERS · B2B',
    title: 'Request a quote.',
    title2: 'Shipped tomorrow.',
    sub: 'Share your shortlist and our team returns a formal quote within 2 business hours.',
    cta: 'Get a Quote',
    href: '/quote',
    image: 'photos/banner1-1-1.webp',
    accent: 'from-mint2 via-brand-50 to-mint',
  },
];

function splitChars(node: HTMLElement) {
  const text = node.textContent || '';
  node.textContent = '';
  const frag = document.createDocumentFragment();
  text.split('').forEach((c) => {
    const span = document.createElement('span');
    span.className = 'char inline-block will-change-transform';
    span.textContent = c === ' ' ? '\u00A0' : c;
    frag.appendChild(span);
  });
  node.appendChild(frag);
  return node.querySelectorAll<HTMLSpanElement>('.char');
}

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [paused]);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const l1 = root.querySelector<HTMLElement>('.hero-title-1');
      const l2 = root.querySelector<HTMLElement>('.hero-title-2');
      if (!l1 || !l2) return;

      const chars1 = splitChars(l1);
      const chars2 = splitChars(l2);

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-eyebrow', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
        .fromTo(chars1, { y: 36, opacity: 0, rotateX: -40 }, { y: 0, opacity: 1, rotateX: 0, stagger: 0.015, duration: 0.6 }, 0.08)
        .fromTo(chars2, { y: 36, opacity: 0, rotateX: -40 }, { y: 0, opacity: 1, rotateX: 0, stagger: 0.015, duration: 0.6 }, 0.2)
        .fromTo('.hero-sub', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.35)
        .fromTo('.hero-ctas > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.4 }, 0.4)
        .fromTo('.hero-image', { scale: 1.04, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }, 0)
        .fromTo('.hero-badge', { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.5 }, 0.5);
    },
    { scope: rootRef, dependencies: [index] }
  );

  // Smooth mouse parallax on the hero image
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(hover: none)').matches) return;

    const img = root.querySelector<HTMLElement>('.hero-image-inner');
    const badges = root.querySelectorAll<HTMLElement>('.hero-badge');
    if (!img) return;

    const xTo = gsap.quickTo(img, 'x', { duration: 0.9, ease: 'power3.out' });
    const yTo = gsap.quickTo(img, 'y', { duration: 0.9, ease: 'power3.out' });

    const bxTo = Array.from(badges).map((b) => gsap.quickTo(b, 'x', { duration: 1.1, ease: 'power3.out' }));
    const byTo = Array.from(badges).map((b) => gsap.quickTo(b, 'y', { duration: 1.1, ease: 'power3.out' }));

    const onMove = (e: MouseEvent) => {
      const r = root.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      xTo(cx * 22);
      yTo(cy * 22);
      bxTo.forEach((fn, i) => fn(cx * (i % 2 ? -18 : 14)));
      byTo.forEach((fn, i) => fn(cy * (i % 2 ? -14 : 16)));
    };

    root.addEventListener('mousemove', onMove);
    return () => root.removeEventListener('mousemove', onMove);
  }, []);

  const slide = slides[index];

  return (
    <section
      ref={rootRef}
      className="container-x section pt-5 pb-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        key={index}
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${slide.accent} transition-colors duration-700`}
      >
        <div className="grid lg:grid-cols-2 gap-4 items-center min-h-[320px] md:min-h-[400px] lg:min-h-[460px]">
          <div className="relative z-10 px-6 md:px-10 lg:px-14 py-10 lg:py-16">
            <div className="hero-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-white/80 mb-5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent-600 animate-pulse-dot opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-600" />
              </span>
              <span className="text-[11px] font-semibold tracking-wider text-brand-700">{slide.eyebrow}</span>
            </div>
            <h1 className="font-display text-display-xl text-ink-900" style={{ perspective: '600px' }}>
              <span className="hero-title-1 block">{slide.title}</span>
              <span className="hero-title-2 block text-brand-600">{slide.title2}</span>
            </h1>
            <p className="hero-sub mt-5 text-base md:text-lg text-ink-600 max-w-lg">{slide.sub}</p>
            <div className="hero-ctas mt-8 flex flex-wrap gap-3">
              <Link to={slide.href} className="btn-primary">
                {slide.cta}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/brands" className="btn-outline">View Brands</Link>
            </div>
            <div className="mt-10 flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? 'w-10 bg-brand-600' : 'w-1.5 bg-ink-300 hover:bg-ink-400'}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
              <div className="ml-4 text-[11px] font-mono text-ink-500">
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </div>
            </div>
          </div>

          <div className="hero-image relative h-full min-h-[280px] md:min-h-[400px] lg:min-h-[460px] overflow-hidden">
            <div className="hero-image-inner absolute inset-0 flex items-center justify-center p-6 lg:p-10 will-change-transform">
              <img
                src={asset(slide.image)}
                alt=""
                className="max-w-full max-h-full object-contain drop-shadow-2xl"
              />
            </div>
            <div className="hero-badge absolute top-6 right-6 hidden md:flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-card will-change-transform">
              <div className="h-8 w-8 rounded-lg bg-brand-600 text-white grid place-items-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 16V8h11l3 4h4v4M3 16h18" />
                  <circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="text-[10px] font-semibold text-ink-400 uppercase tracking-wider">Ships tomorrow</div>
                <div className="text-xs font-bold text-ink-900">Next-day UAE</div>
              </div>
            </div>
            <div className="hero-badge absolute bottom-6 left-6 hidden md:flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-card will-change-transform">
              <div className="h-8 w-8 rounded-lg bg-accent-600 text-white grid place-items-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3z" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="text-[10px] font-semibold text-ink-400 uppercase tracking-wider">Since 2010</div>
                <div className="text-xs font-bold text-ink-900">15+ Yrs · Trusted</div>
              </div>
            </div>
          </div>
        </div>

        {/* Soft scan line for flow */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-600/40 to-transparent" />
      </div>
    </section>
  );
}
