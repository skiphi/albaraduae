import { Link } from 'react-router-dom';
import { brands } from '@/data/brands';
import { categories } from '@/data/categories';
import { asset } from '@/lib/asset';

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white mt-8">
      {/* Newsletter band */}
      <div className="border-b border-white/10">
        <div className="container-x section py-8 grid md:grid-cols-[1fr_auto] gap-4 items-center">
          <div>
            <div className="font-display text-xl md:text-2xl font-bold">Get new products & deals in your inbox</div>
            <div className="text-sm text-white/60 mt-1">No spam — we email monthly with new stock and trade-in offers.</div>
          </div>
          <form className="flex items-center gap-2 max-w-sm w-full">
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm placeholder:text-white/40 focus:outline-none focus:border-mint"
            />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="container-x section py-12 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <img src={asset('photos/Barad_Logo_v2-1-1.webp')} alt="Barad" className="h-10 bg-white rounded px-2 py-1" />
            <div>
              <div className="font-display font-bold text-base">Barad Atlanta Trading LLC</div>
              <div className="text-[11px] text-white/50 uppercase tracking-wider">Est. 2010 · Sharjah, UAE</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70 leading-relaxed">
            Authorized distributor of cold chain, refrigeration, and cold room hardware across the GCC. Genuine, warrantied, in-stock.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-semibold tracking-wider">NSF LISTED</span>
            <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-semibold tracking-wider">EN COMPLIANT</span>
            <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-semibold tracking-wider">GDP READY</span>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="text-[11px] font-bold tracking-widest text-white/50 uppercase mb-4">Catalog</div>
          <ul className="space-y-2 text-[13px] text-white/80">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/shop/${c.slug}`} className="hover:text-mint transition">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <div className="text-[11px] font-bold tracking-widest text-white/50 uppercase mb-4">Brands</div>
          <ul className="space-y-2 text-[13px] text-white/80">
            {brands.slice(0, 6).map((b) => (
              <li key={b.slug}>
                <Link to={`/brands/${b.slug}`} className="hover:text-mint transition">{b.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <div className="text-[11px] font-bold tracking-widest text-white/50 uppercase mb-4">Company</div>
          <ul className="space-y-2 text-[13px] text-white/80">
            <li><Link to="/about" className="hover:text-mint transition">About Us</Link></li>
            <li><Link to="/industries" className="hover:text-mint transition">Industries</Link></li>
            <li><Link to="/contact" className="hover:text-mint transition">Contact</Link></li>
            <li><Link to="/quote" className="hover:text-mint transition">Request Quote</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <div className="text-[11px] font-bold tracking-widest text-white/50 uppercase mb-4">Reach Us</div>
          <ul className="space-y-2 text-[13px] text-white/80">
            <li>Industrial Area 11</li>
            <li>Post Box 61975</li>
            <li>Sharjah, UAE</li>
            <li className="text-mint font-semibold mt-2">+971 6 544 3301</li>
            <li className="text-white/60">info@albaraduae.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x section py-5 flex flex-col md:flex-row justify-between items-center gap-2 text-[11px] text-white/50">
          <div>© {new Date().getFullYear()} Barad Atlanta Trading LLC. All rights reserved.</div>
          <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Shipping Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
