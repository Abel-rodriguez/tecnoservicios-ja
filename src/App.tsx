
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { I18nProvider } from '@/contexts/I18nContext';
import { OfflineReadOnlyProvider } from '@/contexts/OfflineReadOnlyContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import AppLayout from '@/components/layout/AppLayout';
import { useThemeInitializer } from '@/hooks/useThemeInitializer';
import { OfflineIndicator } from '@/components/common/OfflineIndicator';

import Auth from '@/pages/Auth';
import Index from '@/pages/Index';
import Dashboard from '@/pages/Dashboard';
import Clients from '@/pages/Clients';
import Equipment from '@/pages/Equipment';
import Tickets from '@/pages/Tickets';
import Repairs from '@/pages/Repairs';
import Deliveries from '@/pages/Deliveries';
import Inventory from '@/pages/Inventory';
import Stats from '@/pages/Stats';
import Settings from '@/pages/Settings';
import Documentation from '@/pages/Documentation';
import Test from '@/pages/Test';
import NotFound from '@/pages/NotFound';
import LandingPage from '@/pages/landing-page/LandingPage';

import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppInitializer() {
  useThemeInitializer();
  return null;
}

function App() {
  // Validación de seguridad temporalmente removida

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <I18nProvider>
          <OfflineReadOnlyProvider>
            <AppInitializer />
            <Router>
              <div className="page-transition">
                <Routes>
                  <Route path="/landing" element={<LandingPage />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/test" element={<Test />} />
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route
                    path="/*"
                    element={
                      <ProtectedRoute>
                        <AppLayout>
                          <Routes>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/clients" element={<Clients />} />
                            <Route path="/equipment" element={<Equipment />} />
                            <Route path="/tickets" element={<Tickets />} />
                            <Route path="/repairs" element={<Repairs />} />
                            <Route path="/deliveries" element={<Deliveries />} />
                            <Route path="/inventory" element={<Inventory />} />
                            <Route path="/stats" element={<Stats />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/documentation" element={<Documentation />} />
                            <Route path="*" element={<NotFound />} />
                          </Routes>
                        </AppLayout>
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </div>
            </Router>
            <Toaster />
            <OfflineIndicator />
          </OfflineReadOnlyProvider>
        </I18nProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
