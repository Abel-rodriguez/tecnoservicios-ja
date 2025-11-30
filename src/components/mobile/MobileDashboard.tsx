import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Ticket, 
  Wrench, 
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Plus,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '@/contexts/I18nContext';
import { useHapticFeedback } from '@/hooks/useMobileGestures';

interface MobileDashboardProps {
  stats?: {
    totalClients: number;
    openTickets: number;
    activeRepairs: number;
    completedToday: number;
    pendingTickets: number;
    urgentTickets: number;
  };
  recentActivities?: Array<{
    id: string;
    type: 'ticket' | 'repair' | 'client';
    title: string;
    subtitle: string;
    time: string;
    status?: string;
  }>;
  quickActions?: Array<{
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    onClick: () => void;
    color: string;
  }>;
}

export const MobileDashboard: React.FC<MobileDashboardProps> = ({
  stats,
  recentActivities = [],
  quickActions = [],
}) => {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { lightImpact } = useHapticFeedback();

  const defaultStats = {
    totalClients: 0,
    openTickets: 0,
    activeRepairs: 0,
    completedToday: 0,
    pendingTickets: 0,
    urgentTickets: 0,
    ...stats,
  };

  const defaultQuickActions = quickActions.length > 0 ? quickActions : [
    {
      title: 'Nuevo Cliente',
      icon: Users,
      onClick: () => navigate('/clients'),
      color: 'bg-blue-500',
    },
    {
      title: 'Crear Ticket',
      icon: Ticket,
      onClick: () => navigate('/tickets'),
      color: 'bg-green-500',
    },
    {
      title: 'Nueva Reparación',
      icon: Wrench,
      onClick: () => navigate('/repairs'),
      color: 'bg-purple-500',
    },
    {
      title: 'Ver Estadísticas',
      icon: TrendingUp,
      onClick: () => navigate('/stats'),
      color: 'bg-orange-500',
    },
  ];

  const handleQuickAction = (action: () => void) => {
    lightImpact();
    action();
  };

  return (
    <div className="space-y-6 pb-4">
      {/* Welcome Section */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold mb-2">{t.nav.dashboard}</h1>
        <p className="text-muted-foreground">
          Resumen de actividades del día
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="relative overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-2xl font-bold truncate">{defaultStats.openTickets}</p>
                <p className="text-xs text-muted-foreground truncate">Tickets Abiertos</p>
              </div>
              <div className="p-2 bg-blue-500/10 rounded-lg flex-shrink-0">
                <Ticket className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-2xl font-bold truncate">{defaultStats.activeRepairs}</p>
                <p className="text-xs text-muted-foreground truncate">Reparaciones</p>
              </div>
              <div className="p-2 bg-purple-500/10 rounded-lg flex-shrink-0">
                <Wrench className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-2xl font-bold truncate">{defaultStats.completedToday}</p>
                <p className="text-xs text-muted-foreground truncate">Completadas</p>
              </div>
              <div className="p-2 bg-green-500/10 rounded-lg flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-2xl font-bold truncate">{defaultStats.totalClients}</p>
                <p className="text-xs text-muted-foreground truncate">Clientes</p>
              </div>
              <div className="p-2 bg-orange-500/10 rounded-lg flex-shrink-0">
                <Users className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Section */}
      {(defaultStats.urgentTickets > 0 || defaultStats.pendingTickets > 0) && (
        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-yellow-600" />
              Atención Requerida
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {defaultStats.urgentTickets > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm">Tickets urgentes</span>
                <Badge variant="destructive" className="text-xs">
                  {defaultStats.urgentTickets}
                </Badge>
              </div>
            )}
            {defaultStats.pendingTickets > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm">Tickets pendientes</span>
                <Badge variant="secondary" className="text-xs">
                  {defaultStats.pendingTickets}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Acciones Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {defaultQuickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-20 flex-col space-y-2 hover:bg-accent transition-all active:scale-95 overflow-hidden"
                onClick={() => handleQuickAction(action.onClick)}
              >
                <div className={`p-2 rounded-lg ${action.color.replace('bg-', 'bg-')} ${action.color.replace('bg-', 'bg-')}/10 flex-shrink-0`}>
                  <action.icon className={`w-5 h-5 ${action.color.replace('bg-', 'text-').replace('500', '600')}`} />
                </div>
                <span className="text-xs font-medium text-center leading-tight truncate w-full px-1">
                  {action.title}
                </span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      {recentActivities.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base truncate">Actividad Reciente</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 flex-shrink-0"
                onClick={() => navigate('/tickets')}
              >
                <span className="text-xs">Ver todo</span>
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 overflow-hidden">
            {recentActivities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 py-2 overflow-hidden">
                <div className="p-2 bg-muted rounded-lg flex-shrink-0">
                  {activity.type === 'ticket' && <Ticket className="w-4 h-4" />}
                  {activity.type === 'repair' && <Wrench className="w-4 h-4" />}
                  {activity.type === 'client' && <Users className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0 overflow-hidden">
                  <p className="text-sm font-medium truncate">{activity.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{activity.subtitle}</p>
                </div>
                <div className="flex flex-col items-end flex-shrink-0">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
                  {activity.status && (
                    <Badge variant="secondary" className="text-xs mt-1 whitespace-nowrap">
                      {activity.status}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};