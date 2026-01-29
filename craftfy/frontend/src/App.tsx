import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet, useRouterState } from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { InternetIdentityProvider } from './hooks/useInternetIdentity';
import HomePage from './pages/HomePage';
import BuyFormPage from './pages/BuyFormPage';
import ThankYouPage from './pages/ThankYouPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import Header from './components/Header';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { useEffect, useState } from 'react';

// Create QueryClient instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 30000,
    },
  },
});

// Layout component with Header and optimized page transitions
function Layout() {
  const routerState = useRouterState();
  const [displayLocation, setDisplayLocation] = useState(routerState.location);
  const [transitionStage, setTransitionStage] = useState<'fade-in' | 'fade-out'>('fade-in');

  useEffect(() => {
    if (routerState.location !== displayLocation) {
      setTransitionStage('fade-out');
    }
  }, [routerState.location, displayLocation]);

  useEffect(() => {
    if (transitionStage === 'fade-out') {
      const timeout = setTimeout(() => {
        setDisplayLocation(routerState.location);
        setTransitionStage('fade-in');
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [transitionStage, routerState.location]);

  return (
    <>
      <Header />
      <div
        className={`transition-all duration-500 ease-out-quart ${
          transitionStage === 'fade-out' 
            ? 'opacity-0 translate-y-2 scale-[0.98]' 
            : 'opacity-100 translate-y-0 scale-100'
        }`}
        style={{ 
          willChange: 'opacity, transform',
          transform: 'translateZ(0)',
        }}
      >
        <Outlet />
      </div>
      <Toaster />
    </>
  );
}

// Root route with layout
const rootRoute = createRootRoute({
  component: Layout,
});

// Define child routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const buyFormRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/buy',
  component: BuyFormPage,
});

const thankYouRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/thank-you',
  component: ThankYouPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboardPage,
});

// Build route tree
const routeTree = rootRoute.addChildren([homeRoute, buyFormRoute, thankYouRoute, adminRoute]);

// Create router instance
const router = createRouter({ 
  routeTree,
  defaultPreload: 'intent',
});

// Declare router type for TypeScript
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
      <QueryClientProvider client={queryClient}>
        <InternetIdentityProvider>
          <RouterProvider router={router} />
        </InternetIdentityProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
