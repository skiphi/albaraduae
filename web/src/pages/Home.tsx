import { HeroCarousel } from '@/components/home/HeroCarousel';
import { ServiceStrip } from '@/components/home/ServiceStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { DealBanner } from '@/components/home/DealBanner';
import { ProductRail } from '@/components/home/ProductRail';
import { BrandStrip } from '@/components/home/BrandStrip';
import { IndustriesBand } from '@/components/home/IndustriesBand';
import { TrustBand } from '@/components/home/TrustBand';
import { CTABand } from '@/components/home/CTABand';
import { AnnouncementBar } from '@/components/home/AnnouncementBar';
import { products } from '@/data/products';

export function Home() {
  const bestSellers = products.filter((p) => p.badge === 'BEST SELLER' || p.badge === 'EXCLUSIVE');
  const newArrivals = products.filter((p) => p.badge === 'NEW' || p.badge === 'RESTOCKED');
  const deals = products.slice(0, 8);

  return (
    <div>
      <AnnouncementBar />
      <HeroCarousel />
      <ServiceStrip />
      <CategoryGrid />
      <DealBanner />
      <ProductRail
        title="Best Sellers"
        subtitle="What the cold chain orders most."
        products={bestSellers.length ? bestSellers : deals}
        tint="brand"
      />
      <BrandStrip />
      <ProductRail
        title="New Arrivals & Restocked"
        subtitle="Fresh to the warehouse."
        products={newArrivals.length ? newArrivals : deals.slice(3)}
        tint="mint"
      />
      <IndustriesBand />
      <TrustBand />
      <ProductRail
        title="Deals of the Week"
        subtitle="Competitive pricing, genuine hardware."
        products={deals}
        tint="accent"
      />
      <CTABand />
    </div>
  );
}
