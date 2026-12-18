import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import PageLoader from './components/PageLoader';
import { legacyServiceSlugs } from './data/services';

// Home ships in the first bundle; other pages load on demand.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const Contact = lazy(() => import('./pages/Contact'));
const ComingSoon = lazy(() => import('./pages/ComingSoon'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ServiceRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/services#${legacyServiceSlugs[slug] || slug}`} replace />;
}

function ProjectRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/portfolio/${slug}`} replace />;
}

const page = (element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>;

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={page(<AboutPage />)} />
        <Route path="/services" element={page(<ServicesPage />)} />
        <Route path="/services/:slug" element={<ServiceRedirect />} />
        <Route path="/products" element={page(<ProductsPage />)} />
        <Route path="/products/:slug" element={page(<ProductDetail />)} />
        <Route path="/portfolio" element={page(<PortfolioPage />)} />
        <Route path="/portfolio/:slug" element={page(<ProjectDetail />)} />
        <Route path="/pricing" element={page(<PricingPage />)} />
        <Route path="/contact" element={page(<Contact />)} />

        {/* Old URLs keep working */}
        <Route path="/projects" element={<Navigate to="/portfolio" replace />} />
        <Route path="/projects/:slug" element={<ProjectRedirect />} />
        <Route path="/solutions" element={<Navigate to="/services#custom-solutions" replace />} />

        {/* Not written yet, and not linked from the site until they are */}
        <Route path="/faq" element={page(<ComingSoon title="FAQ" />)} />
        <Route path="/privacy-policy" element={page(<ComingSoon title="Privacy Policy" />)} />
        <Route path="/terms" element={page(<ComingSoon title="Terms & Conditions" />)} />

        <Route path="*" element={page(<NotFound />)} />
      </Route>
    </Routes>
  );
}
