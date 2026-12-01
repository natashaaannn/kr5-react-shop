import { lazy, Suspense, useEffect } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import PageBreadcrumbs from './components/PageBreadcrumbs.jsx';
import { useShop } from './context/useShop.js';
import './App.css';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const CatalogPage = lazy(() => import('./pages/CatalogPage.jsx'));
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const OrderPage = lazy(() => import('./pages/OrderPage.jsx'));
const ContactsPage = lazy(() => import('./pages/ContactsPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function RouteScroll() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { notice, setNotice } = useShop();
  return <div className="app">
    <a className="skip-link" href="#main">К основному содержимому</a>
    <Header />
    <RouteScroll />
    <main className="main-content" id="main" tabIndex={-1}>
      <PageBreadcrumbs />
      <Suspense fallback={<p role="status">Загрузка страницы…</p>}>
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/catalog/:productId" element={<ProductPage />} />
        <Route path="/category/:category" element={<CatalogPage />} />
        <Route path="/favorites" element={<CatalogPage favoritesOnly />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </Suspense>
    </main>
    <footer className="site-footer">
      <strong>SpookyShop</strong>
      <span>© 2026</span>
    </footer>
    <Snackbar key={notice} open={Boolean(notice)} autoHideDuration={3500} onClose={(_, reason) => { if (reason !== 'clickaway') setNotice(''); }} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
      <Alert severity="info" onClose={() => setNotice('')} variant="filled" sx={{ maxWidth: '100%' }}>
        {notice}
      </Alert>
    </Snackbar>
  </div>;
}
