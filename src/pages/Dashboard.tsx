
import React, { useState, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, CheckSquare, Users, AlertTriangle, RefreshCw } from 'lucide-react';
import { StatusCard } from '@/components/dashboard/StatusCard';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import RecentRepairs from '@/components/dashboard/RecentRepairs';
import RecentDeliveries from '@/components/dashboard/RecentDeliveries';
import Calendar from '@/components/dashboard/Calendar';
import QuickActions from '@/components/dashboard/QuickActions';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { MobileDashboard } from '@/components/mobile/MobileDashboard';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';
import { useOptimizedDashboardStats, useOptimizedReparaciones, useInvalidateRelatedQueries } from '@/hooks/useOptimizedQueries';
import { useDeliveriesList } from '@/hooks/useOptimizedDeliveries';
import { useRecentActivity } from '@/hooks/useRecentActivity';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useI18n } from '@/contexts/I18nContext';
import { useIsMobile } from '@/hooks/use-mobile';

// Componente de loading mejorado
const LoadingFallback = () => {
  const { t } = useI18n();
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="h-6 md:h-8 bg-gray-200 rounded animate-pulse"></div>
      <div className="grid gap-3 md:gap-4 grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 md:h-32 bg-gray-200 rounded animate-pulse"></div>
        ))}
      </div>
      <div className="text-center text-muted-foreground">{t.common.loading}</div>
    </div>
  );
};

// Componente de error mejorado
const ErrorFallback = ({ onRetry }: { onRetry: () => void }) => {
  const { t } = useI18n();
  return (
    <div className="text-center py-12 space-y-4">
      <div className="text-red-500">
        <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
        <h3 className="text-lg font-medium">{t.dashboard.errorLoadingData}</h3>
        <p className="text-sm text-gray-600 mt-2">
          {t.dashboard.unexpectedError}
        </p>
      </div>
      <Button onClick={onRetry} variant="outline">
        <RefreshCw className="h-4 w-4 mr-2" />
        {t.common.retry}
      </Button>
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [currentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const isMobile = useIsMobile();
  const permissions = useOptimizedPermissions();

  const stats = useOptimizedDashboardStats();
  const { data: reparaciones = [], isLoading, error, refetch } = useOptimizedReparaciones();
  const { data: deliveries = [], isLoading: isLoadingDeliveries } = useDeliveriesList();
  const { data: recentActivities = [], isLoading: isLoadingActivities } = useRecentActivity();
  const { invalidateAll, clearCache } = useInvalidateRelatedQueries();

  // Manejo de refresh manual
  const handleRefresh = async () => {
    try {
      toast.info(t.dashboard.updatingData);
      await refetch();
      invalidateAll();
      toast.success(t.dashboard.dataUpdatedSuccessfully);
    } catch (error) {
      console.error('Error refreshing data:', error);
      toast.error(t.dashboard.errorUpdatingData);
    }
  };

  // Manejo de limpieza de cache
  const handleClearCache = () => {
    clearCache();
    toast.success(t.dashboard.cacheCleared);
    window.location.reload(); // Recargar para obtener datos frescos
  };

  // Si hay error crítico, mostrar componente de error
  if (stats.hasError && !isLoading) {
    return (
      <div className="space-y-4 md:space-y-6">
        <DashboardHeader onNewRepair={() => navigate('/repairs')} />
        <ErrorFallback onRetry={handleRefresh} />
        <div className="text-center">
          <Button onClick={handleClearCache} variant="ghost" size="sm">
            {t.dashboard.clearCache}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<LoadingFallback />}>
      <div className="space-y-5 md:space-y-7">
        <DashboardHeader onNewRepair={() => navigate('/repairs')} />

        <OfflineDataBanner module="Dashboard" />

        {/* Status cards con diseño mejorado */}
        <div className="grid gap-4 md:gap-5 grid-cols-2 lg:grid-cols-4">
          <StatusCard
            title={t.dashboard.pendingRepairs}
            value={stats.isLoading ? "..." : stats.pendientes.toString()}
            icon={<Clock className="h-4 w-4 md:h-5 md:w-5" />}
            description={stats.isLoading ? t.common.loading : t.dashboard.inProcess}
            gradient="from-blue-500/20 to-blue-500/5"
            className="border-l-4 border-l-blue-500"
          />
          
          <StatusCard
            title={t.dashboard.completedRepairs}
            value={stats.isLoading ? "..." : stats.completadas.toString()}
            icon={<CheckSquare className="h-4 w-4 md:h-5 md:w-5" />}
            description={stats.isLoading ? t.common.loading : t.dashboard.finished}
            gradient="from-green-500/20 to-green-500/5"
            className="border-l-4 border-l-green-500"
          />
          
          <StatusCard
            title={t.dashboard.activeClients}
            value={stats.isLoading ? "..." : stats.clientes.toString()}
            icon={<Users className="h-4 w-4 md:h-5 md:w-5" />}
            description={stats.isLoading ? t.common.loading : t.dashboard.registered}
            gradient="from-yellow-500/20 to-yellow-500/5"
            className="border-l-4 border-l-yellow-500"
          />
          
          <StatusCard
            title={t.dashboard.delayedRepairs}
            value={stats.isLoading ? "..." : stats.retrasadas.toString()}
            icon={<AlertTriangle className="h-4 w-4 md:h-5 md:w-5" />}
            description={stats.isLoading ? t.common.loading : t.dashboard.needsAttention}
            gradient="from-red-500/20 to-red-500/5"
            className="border-l-4 border-l-red-500"
          />
        </div>

        {/* Botón de refresh si hay problemas */}
        {(stats.hasError || error) && (
          <div className="text-center animate-in fade-in duration-300">
            <Button onClick={handleRefresh} variant="outline" size="sm" className="shadow-md">
              <RefreshCw className="h-4 w-4 mr-2" />
              {t.dashboard.refresh}
            </Button>
          </div>
        )}

        {/* Main content area con diseño mejorado */}
        <div className="grid gap-5 md:gap-7 grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5 md:space-y-7">
            <div className="animate-in slide-in-from-left duration-500">
              <RecentRepairs 
                repairsData={reparaciones} 
                loading={isLoading} 
                onViewAll={() => navigate('/repairs')} 
              />
            </div>
            
            <div className="animate-in slide-in-from-left duration-500 delay-100">
              <RecentDeliveries 
                deliveriesData={deliveries} 
                loading={isLoadingDeliveries} 
                onViewAll={() => navigate('/deliveries')} 
              />
            </div>
          </div>

          <div className="space-y-5 md:space-y-7">
            {permissions.isAdmin && (
              <div className="animate-in slide-in-from-right duration-500">
                <RecentActivity 
                  activities={recentActivities}
                  loading={isLoadingActivities}
                />
              </div>
            )}
            
            <div className="animate-in slide-in-from-right duration-500 delay-100">
              <Calendar 
                currentDate={currentDate} 
                selectedDay={selectedDay} 
                onSelectDay={setSelectedDay} 
              />
            </div>
            
            <div className="animate-in slide-in-from-right duration-500 delay-200">
              <QuickActions 
                onNewRepair={() => navigate('/repairs')} 
                onNewClient={() => navigate('/clients')} 
              />
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default Dashboard;
