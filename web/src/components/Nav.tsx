import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { categories } from '@/data/categories';
import { useQuote } from '@/store/quote';
import { products } from '@/data/products';
import { asset } from '@/lib/asset';

const mainLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/brands', label: 'Brands' },
  { to: '/industries', label: 'Industries' },
  { to: '/contact', label: 'Contact Us' },
];

export function Nav({ onQuoteClick }: { onQuoteClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const { pathname } = useLocation();
  const quoteCount = useQuote((s) => s.items.reduce((a, b) => a + b.quantity, 0));
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Click outside for products mega menu
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const matches =
    searchQ.trim().length >= 2
      ? products
          .filter((p) =>
            [p.name, p.sku, p.shortDesc].some((t) =>
              t.toLowerCase().includes(searchQ.toLowerCase())
            )
          )
          .slice(0, 6)
      : [];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-shadow ${scrolled ? 'shadow-nav' : ''}`}>
      {/* Top blue utility bar */}
      <div className="bg-brand-600 text-white text-[12px]">
        <div className="container-x px-4 md:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar">
            <a href="tel:+97165443301" className="inline-flex items-center gap-1.5 hover:text-white/80 transition whitespace-nowrap">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 15.5c-1 0-2-.5-3-1-.5-.2-1 0-1 0l-1.5 1.5s-3-1-5-3l1.5-1.5s.2-.5 0-1c-.5-1-1-2-1-3 0-.5-.5-1-1-1H7c-.5 0-1 .5-1 1 0 7 6 13 13 13 .5 0 1-.5 1-1v-2c0-.5-.5-1-1-1z" />
              </svg>
              +971 6 544 3301
            </a>
            <a href="tel:+97165771433" className="hidden sm:inline hover:text-white/80 transition whitespace-nowrap">+971 6 577 1433</a>
            <a href="mailto:info@albaraduae.com" className="hidden md:inline-flex items-center gap-1.5 hover:text-white/80 transition whitespace-nowrap">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              info@albaraduae.com
            </a>
            <a href="mailto:sales@albaraduae.com" className="hidden lg:inline hover:text-white/80 transition whitespace-nowrap">sales@albaraduae.com</a>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-white/90 whitespace-nowrap">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            Post Box-61975, Industrial Area-11, Sharjah, UAE
          </div>
        </div>
      </div>

      {/* Main white header */}
      <div className="bg-white border-b border-ink-100">
        <div className="container-x px-4 md:px-8 h-[72px] flex items-center gap-4 lg:gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 focus-ring rounded-lg -m-1 p-1">
            <img
              src={asset('photos/Barad_Logo_v2-1-1.webp')}
              alt="Barad Atlanta"
              className="h-10 w-auto"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-[17px] font-bold text-ink-900">Barad Atlanta</span>
              <span className="text-[11px] text-ink-500">Trading LLC</span>
            </div>
          </Link>

          {/* Search */}
          <div className="relative flex-1 max-w-[680px] hidden md:block">
            <div className={`relative flex items-center bg-white border rounded-full transition-all ${searchOpen ? 'border-brand-500 ring-4 ring-brand-500/10 shadow-sm' : 'border-ink-200 hover:border-ink-300'}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-4 text-ink-400">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="search"
                placeholder="Search for products, SKU, or brand…"
                value={searchQ}
                onChange={(e) => {
                  setSearchQ(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                className="flex-1 bg-transparent py-2.5 px-3 text-sm placeholder:text-ink-400 focus:outline-none"
              />
              {searchQ && (
                <button
                  onClick={() => {
                    setSearchQ('');
                    setSearchOpen(false);
                  }}
                  className="mr-2 h-7 w-7 rounded-full grid place-items-center text-ink-400 hover:bg-ink-50"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              )}
            </div>
            {searchOpen && matches.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl border border-ink-100 shadow-pop overflow-hidden z-50">
                {matches.map((p) => (
                  <Link
                    to={`/product/${p.slug}`}
                    key={p.id}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 hover:bg-ink-50 transition"
                  >
                    <img src={asset(p.image)} alt="" className="h-12 w-12 rounded-md object-cover bg-ink-50" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-ink-900 truncate">{p.name}</div>
                      <div className="text-[11px] text-ink-500">{p.sku} · {p.brand}</div>
                    </div>
                    <div className="text-sm font-semibold text-brand-600 whitespace-nowrap">AED {p.price}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-2 md:gap-4">
            <Link
              to="/contact"
              className="hidden lg:flex items-center gap-2 text-ink-700 hover:text-brand-600 transition"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1-4 5-6 8-6s7 2 8 6" />
              </svg>
              <div className="leading-tight text-left">
                <div className="text-[10px] text-ink-400">Sign In</div>
                <div className="text-[13px] font-semibold">Account</div>
              </div>
            </Link>
            <button
              onClick={onQuoteClick}
              className="relative flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-ink-50 hover:bg-brand-600 hover:text-white text-ink-800 transition"
              aria-label="Open quote"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 6h18l-2 12H5z" />
                <circle cx="9" cy="21" r="1" />
                <circle cx="17" cy="21" r="1" />
              </svg>
              <span className="hidden md:inline text-[13px] font-semibold">Quote</span>
              {quoteCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent-600 text-white text-[10px] font-bold inline-flex items-center justify-center">
                  {quoteCount}
                </span>
              )}
            </button>
            <button
              className="lg:hidden p-2 text-ink-700"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Category + main nav row */}
      <div className="bg-white border-b border-ink-100 hidden lg:block">
        <div className="container-x px-4 md:px-8 h-[52px] flex items-center gap-6">
          {/* Products mega dropdown */}
          <div ref={productsRef} className="relative">
            <button
              onClick={() => setProductsOpen((v) => !v)}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-lg font-semibold text-[13px] transition ${productsOpen ? 'bg-brand-50 text-brand-600' : 'bg-ink-50 text-ink-800 hover:bg-brand-50 hover:text-brand-600'}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              All Products
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition ${productsOpen ? 'rotate-180' : ''}`}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {productsOpen && (
              <div className="absolute left-0 top-full mt-2 w-[640px] bg-white rounded-xl border border-ink-100 shadow-pop p-2 z-50 grid grid-cols-2 gap-1">
                {categories.map((c) => (
                  <Link
                    to={`/shop/${c.slug}`}
                    key={c.slug}
                    onClick={() => setProductsOpen(false)}
                    className="group flex items-start gap-3 p-3 rounded-lg hover:bg-brand-50 transition"
                  >
                    <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-600 grid place-items-center group-hover:bg-brand-600 group-hover:text-white transition shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d={c.icon} />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink-900 group-hover:text-brand-600 transition">{c.name}</div>
                      <div className="text-[11px] text-ink-500 truncate">{c.tagline}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <nav className="flex items-center gap-6">
            {mainLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-semibold transition ${isActive ? 'text-brand-600' : 'text-ink-700 hover:text-brand-600'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-[17px] h-[3px] bg-brand-600 rounded-t" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-4 text-[12px] text-ink-500">
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12l3 3 5-6" />
              </svg>
              <span>Next-day UAE dispatch</span>
            </span>
            <span className="h-3 w-px bg-ink-200" />
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1E3FA8" strokeWidth="2">
                <path d="M12 2L4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3z" />
              </svg>
              <span>Authorized distributor</span>
            </span>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-ink-100 max-h-[70vh] overflow-y-auto">
          <div className="container-x px-4 py-3">
            <div className="relative flex items-center bg-white border border-ink-200 rounded-full mb-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-4 text-ink-400">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="search"
                placeholder="Search…"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                className="flex-1 bg-transparent py-2.5 px-3 text-sm focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-1 mb-3">
              {mainLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-semibold ${isActive ? 'bg-brand-50 text-brand-600' : 'text-ink-800'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-ink-500 px-3 mb-1">Categories</div>
            <div className="grid grid-cols-2 gap-1">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/shop/${c.slug}`}
                  className="px-3 py-2 rounded-lg text-[13px] text-ink-700 hover:bg-ink-50"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
