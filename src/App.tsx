// src/App.tsx
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import i18n from './i18n/config';
import './i18n/config';

// App Pages
import Index from './pages/Index';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Onboarding from './pages/auth/Onboarding';
import VerifyEmail from './pages/auth/VerifyEmail';
import AuthAction from './pages/auth/AuthAction';
import ForgotPassword from './pages/auth/ForgotPassword';
import Dashboard from './pages/app/Dashboard';
import OffersList from './pages/app/OffersList';
import CreateOffer from './pages/app/CreateOffer';
import ViewOffer from './pages/app/ViewOffer';
import EditOffer from './pages/app/EditOffer';
import Clients from './pages/app/Clients';
import Settings from './pages/app/Settings';
import Checkout from './pages/Checkout';
import NotFound from './pages/NotFound';

// Public pages
import About from './pages/legale/About';
import Blog from './pages/legale/Blog';
import Contact from './pages/legale/Contact';
import Careers from './pages/legale/Careers';
import Pricing from './components/landing/PricingPreview';
import Terms from './pages/legale/Terms';
import Privacy from './pages/legale/Privacy';
import Cookies from './pages/legale/Cookies';
import GDPR from './pages/legale/Gdpr';

const queryClient = new QueryClient();

// ─── Route Guards ─────────────────────────────────────────────────────────────

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

const PublicAuthRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/app" replace /> : <>{children}</>;
};

// ─── App ──────────────────────────────────────────────────────────────────────

function AppRoutes() {
  useEffect(() => {
    const saved = localStorage.getItem('offercraft_lang') || localStorage.getItem('i18nextLng') || 'ro';
    i18n.changeLanguage(saved);
  }, []);

  return (
    <Routes>
      {/* Landing page */}
      <Route path="/" element={<Index />} />

      {/* Auth action handler (email verification link) */}
      <Route path="/auth/action" element={<AuthAction />} />

      {/* Auth pages */}
      <Route path="/login"          element={<PublicAuthRoute><Login /></PublicAuthRoute>} />
      <Route path="/signup"         element={<PublicAuthRoute><Signup /></PublicAuthRoute>} />
      <Route path="/forgot-password" element={<PublicAuthRoute><ForgotPassword /></PublicAuthRoute>} />

      {/* Post-signup flow */}
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/onboarding"   element={<Onboarding />} />

      {/* App pages — protected */}
      <Route path="/app"                 element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/app/offers"          element={<PrivateRoute><OffersList /></PrivateRoute>} />
      <Route path="/app/offers/new"      element={<PrivateRoute><CreateOffer /></PrivateRoute>} />
      <Route path="/app/offers/:id"      element={<PrivateRoute><ViewOffer /></PrivateRoute>} />
      <Route path="/app/offers/:id/edit" element={<PrivateRoute><EditOffer /></PrivateRoute>} />
      <Route path="/app/clients"         element={<PrivateRoute><Clients /></PrivateRoute>} />
      <Route path="/app/settings"        element={<PrivateRoute><Settings /></PrivateRoute>} />

      {/* Checkout */}
      <Route path="/checkout" element={<Checkout />} />

      {/* Public / marketing pages */}
      <Route path="/pricing"  element={<Pricing />} />
      <Route path="/about"    element={<About />} />
      <Route path="/blog"     element={<Blog />} />
      <Route path="/contact"  element={<Contact />} />
      <Route path="/careers"  element={<Careers />} />

      {/* Legal pages */}
      <Route path="/terms"    element={<Terms />} />
      <Route path="/privacy"  element={<Privacy />} />
      <Route path="/cookies"  element={<Cookies />} />
      <Route path="/gdpr"     element={<GDPR />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;