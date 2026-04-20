import { Link } from 'react-router-dom';
import { brands } from '@/data/brands';
import { asset } from '@/lib/asset';

export function BrandStrip() {
  return (
    <section className="container-x section py-8">
      <div className="bg-white border border-ink-100 rounded-2xl p-6 lg:p-8">
        <div className="flex items-end justify-between mb-5 gap-4">
          <div>
            <h2 className="font-display text-display-md text-ink-900">Authorized brands</h2>
            <p className="text-sm text-ink-500 mt-1">Genuine parts from 17+ trusted global manufacturers.</p>
          </div>
          <Link to="/brands" className="text-sm font-semibold text-brand-600 hover:text-brand-700 link-underline hidden sm:inline">
            All brands →
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
          {brands.map((b) => (
            <Link
              key={b.slug}
              to={`/brands/${b.slug}`}
              className="group relative aspect-[5/3] rounded-xl bg-cloud hover:bg-white hover:shadow-card border border-transparent hover:border-ink-100 transition-all grid place-items-center p-3"
              title={b.name}
            >
              <img
                src={asset(b.logo)}
                alt={b.name}
                className="max-w-full max-h-full object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
