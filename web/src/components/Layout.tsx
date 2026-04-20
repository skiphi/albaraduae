import { Outlet } from 'react-router-dom';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';
import { QuoteDrawer } from './QuoteDrawer';
import { SmoothScroll } from '@/lib/smoothScroll';
import { useQuote } from '@/store/quote';

export function Layout() {
  const openQuote = useQuote((s) => s.open);
  return (
    <SmoothScroll>
      <Nav onQuoteClick={openQuote} />
      <main className="min-h-screen pt-[110px] lg:pt-[162px]">
        <Outlet />
      </main>
      <Footer />
      <QuoteDrawer />
      <PageTransition />
    </SmoothScroll>
  );
}
