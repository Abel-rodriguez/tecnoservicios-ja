
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppSidebar } from './AppSidebar';
import { MobileNavbar } from './MobileNavbar';
import Navbar from './Navbar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { OfflineIndicator } from '@/components/common/OfflineIndicator';
import { Calculator } from '@/components/common/Calculator';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { Home, Ticket, Wrench, Truck, Calculator as CalcIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const isMobile = useIsMobile();
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  return (
    <SidebarProvider defaultOpen={!isMobile}>
      <div className="min-h-screen flex w-full bg-background overflow-x-hidden">
        <AppSidebar />
        <SidebarInset className="flex flex-col flex-1 min-w-0 max-w-full">
          {isMobile ? <MobileNavbar /> : <Navbar />}
          <main className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 lg:p-6 pb-16 md:pb-6 w-full">
            <div className="mx-auto max-w-7xl w-full">
              {children}
            </div>
          </main>
          {isMobile && <MobileBottomNavigation />}
          <OfflineIndicator />

          {/* Calculator tab button - Papers Please style */}
          <button
            onClick={() => setIsCalculatorOpen(!isCalculatorOpen)}
            className={cn(
              "fixed z-40 transition-all duration-300 group",
              isMobile 
                ? "bottom-20 right-0 h-12 w-12 rounded-l-xl" 
                : "top-1/2 -translate-y-1/2 right-0 h-20 w-10 rounded-l-2xl",
              "bg-primary hover:bg-primary/90 shadow-lg border-l border-t border-b border-border",
              isCalculatorOpen ? 'translate-x-full opacity-0 pointer-events-none' : 'translate-x-0 opacity-100'
            )}
            style={{
              clipPath: isMobile 
                ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' 
                : 'polygon(0 0, 85% 0, 100% 15%, 100% 85%, 85% 100%, 0 100%)'
            }}
          >
            <CalcIcon className={cn(
              "text-primary-foreground transition-transform group-hover:scale-110",
              isMobile ? "w-5 h-5 ml-2" : "w-6 h-6 ml-1"
            )} />
          </button>

          <Calculator 
            isOpen={isCalculatorOpen} 
            onClose={() => setIsCalculatorOpen(false)} 
            isMobile={isMobile}
          />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

// Bottom navigation for mobile
const MobileBottomNavigation: React.FC = () => {
  const { t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const permissions = useOptimizedPermissions();

  const bottomNavItems = [
    {
      title: t.nav.dashboard,
      url: '/dashboard',
      icon: Home,
      show: true,
    },
    {
      title: t.nav.tickets,
      url: '/tickets',
      icon: Ticket,
      show: permissions.canViewTickets,
    },
    {
      title: t.nav.repairs,
      url: '/repairs',
      icon: Wrench,
      show: permissions.canViewRepairs,
    },
    {
      title: t.nav.deliveries,
      url: '/deliveries',
      icon: Truck,
      show: permissions.canViewDeliveries,
    },
  ].filter(item => item.show);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-t border-border md:hidden">
      <div className="flex justify-around items-center py-1.5 px-0.5 safe-area-bottom">
        {bottomNavItems.map((item) => {
          const isActive = location.pathname === item.url;
          const Icon = item.icon;
          
          return (
            <button
              key={item.title}
              onClick={() => navigate(item.url)}
              className={`flex flex-col items-center justify-center min-w-0 flex-1 py-1.5 px-0.5 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'text-primary bg-primary/10 scale-105' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent active:scale-95'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] font-medium truncate max-w-full leading-tight">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AppLayout;
