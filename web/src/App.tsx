import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { BrandLoader } from '@/components/BrandLoader';

const Shop = lazy(() => import('@/pages/Shop').then((m) => ({ default: m.Shop })));
const ProductDetail = lazy(() => import('@/pages/ProductDetail').then((m) => ({ default: m.ProductDetail })));
const BrandIndex = lazy(() => import('@/pages/BrandIndex').then((m) => ({ default: m.BrandIndex })));
const BrandDetail = lazy(() => import('@/pages/BrandDetail').then((m) => ({ default: m.BrandDetail })));
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
const Industries = lazy(() => import('@/pages/Industries').then((m) => ({ default: m.Industries })));
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })));
const QuoteReview = lazy(() => import('@/pages/QuoteReview').then((m) => ({ default: m.QuoteReview })));

const wrap = (el: React.ReactNode) => <Suspense fallback={<BrandLoader />}>{el}</Suspense>;

// Trim trailing slash for router basename
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={wrap(<Shop />)} />
          <Route path="/shop/:category" element={wrap(<Shop />)} />
          <Route path="/product/:slug" element={wrap(<ProductDetail />)} />
          <Route path="/brands" element={wrap(<BrandIndex />)} />
          <Route path="/brands/:slug" element={wrap(<BrandDetail />)} />
          <Route path="/about" element={wrap(<About />)} />
          <Route path="/industries" element={wrap(<Industries />)} />
          <Route path="/contact" element={wrap(<Contact />)} />
          <Route path="/quote" element={wrap(<QuoteReview />)} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
