import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from '@/lib/gsap';
import { asset } from '@/lib/asset';

// Five-panel splitter curtain. Panels wipe down (top-origin), hold briefly with
// a brand logo glint, then wipe up (bottom-origin). Smooth stagger both ways.
const PANEL_COUNT = 5;

export function PageTransition() {
  const panelsRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    const panels = panelsRef.current?.querySelectorAll<HTMLDivElement>('.tp-panel');
    const logo = logoRef.current!;
    const bar = barRef.current!;
    if (!panels) return;

    // Top progress bar preview
    gsap.set(bar, { scaleX: 0, opacity: 1 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });

    tl.to(bar, { scaleX: 0.7, duration: 0.4, ease: 'power2.out' }, 0);

    // IN — panels wipe down
    tl.set(panels, { scaleY: 0, transformOrigin: '50% 0%' })
      .set(logo, { opacity: 0, scale: 0.92, y: 8 })
      .to(panels, { scaleY: 1, duration: 0.5, stagger: 0.055 }, 0.05)
      // brand glint in the middle
      .to(logo, { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: 'power3.out' }, '-=0.15')
      .add(() => {
        window.scrollTo(0, 0);
        (window as any).__lenis?.scrollTo(0, { immediate: true });
      })
      .to(logo, { opacity: 0, scale: 0.96, duration: 0.2, ease: 'power2.in' }, '+=0.1')
      // OUT — panels wipe up (bottom-origin), staggered back
      .set(panels, { transformOrigin: '50% 100%' })
      .to(
        panels,
        { scaleY: 0, duration: 0.5, stagger: { each: 0.055, from: 'end' } },
        '-=0.05'
      )
      .to(bar, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, '-=0.5')
      .to(bar, { opacity: 0, duration: 0.2 });
  }, [pathname]);

  return (
    <>
      {/* Thin top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none">
        <div
          ref={barRef}
          className="h-full bg-accent-600 origin-left"
          style={{ transform: 'scaleX(0)', opacity: 0 }}
        />
      </div>

      {/* Panel curtain */}
      <div
        ref={panelsRef}
        className="fixed inset-0 z-[9997] pointer-events-none flex"
        aria-hidden
      >
        {Array.from({ length: PANEL_COUNT }).map((_, i) => (
          <div
            key={i}
            className="tp-panel flex-1 h-full will-change-transform"
            style={{
              transform: 'scaleY(0)',
              transformOrigin: '50% 0%',
              background:
                i % 2 === 0
                  ? 'linear-gradient(180deg, #1E3FA8 0%, #182F86 100%)'
                  : 'linear-gradient(180deg, #182F86 0%, #122362 100%)',
              borderRight: i < PANEL_COUNT - 1 ? '1px solid rgba(255,255,255,0.06)' : undefined,
            }}
          />
        ))}
      </div>

      {/* Logo glint overlay */}
      <div
        ref={logoRef}
        className="fixed inset-0 z-[9998] grid place-items-center pointer-events-none"
        style={{ opacity: 0 }}
        aria-hidden
      >
        <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-3 shadow-pop">
          <img src={asset('photos/Barad_Logo_v2-1-1.webp')} alt="" className="h-10 w-auto" />
          <div className="leading-tight">
            <div className="font-display font-bold text-ink-900 text-[15px]">Barad Atlanta</div>
            <div className="text-[10px] uppercase tracking-[0.22em] font-semibold text-brand-600 flex items-center gap-1.5 mt-0.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent-600 opacity-70 animate-pulse-dot" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-600" />
              </span>
              <span>Loading…</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
