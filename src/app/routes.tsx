import { createBrowserRouter, Navigate, useLocation } from 'react-router';
import { lazy, Suspense } from 'react';
import { RootLayout } from './layouts/RootLayout';
import { PageLoadingSpinner } from './components/LoadingSkeleton';
import { useAuth } from './contexts/AuthContext';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const Products = lazy(() => import('./pages/Products').then(m => ({ default: m.Products })));
const ProductDetail = lazy(() => import('./pages/ProductDetail').then(m => ({ default: m.ProductDetail })));
const Cart = lazy(() => import('./pages/Cart').then(m => ({ default: m.Cart })));
const Checkout = lazy(() => import('./pages/Checkout').then(m => ({ default: m.Checkout })));
const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const SignUp = lazy(() => import('./pages/SignUp').then(m => ({ default: m.SignUp })));

// Wrapper component for lazy loaded routes
const LazyRoute = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<PageLoadingSpinner />}>
    {children}
  </Suspense>
);

const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <PageLoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <>{children}</>;
};

const GuestOnlyRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <PageLoadingSpinner />;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { 
        index: true, 
        element: <LazyRoute><Home /></LazyRoute>
      },
      { 
        path: 'products', 
        element: <LazyRoute><Products /></LazyRoute>
      },
      { 
        path: 'product/:id', 
        element: <LazyRoute><ProductDetail /></LazyRoute>
      },
      { 
        path: 'cart', 
        element: <LazyRoute><Cart /></LazyRoute>
      },
      { 
        path: 'checkout', 
        element: (
          <RequireAuth>
            <LazyRoute><Checkout /></LazyRoute>
          </RequireAuth>
        )
      },
      { 
        path: 'login', 
        element: (
          <GuestOnlyRoute>
            <LazyRoute><Login /></LazyRoute>
          </GuestOnlyRoute>
        )
      },
      { 
        path: 'signup', 
        element: (
          <GuestOnlyRoute>
            <LazyRoute><SignUp /></LazyRoute>
          </GuestOnlyRoute>
        )
      },
    ],
  },
]);