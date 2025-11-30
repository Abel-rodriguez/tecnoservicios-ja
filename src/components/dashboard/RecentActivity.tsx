import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Ticket, 
  Wrench, 
  CheckCircle, 
  Package, 
  Users,
  ArrowRight,
  Clock
} from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { es, enUS, fr, pt } from 'date-fns/locale';

interface Activity {
  id: string;
  type: 'ticket' | 'repair' | 'delivery' | 'client';
  title: string;
  description: string;
  timestamp: Date;
  status?: 'pending' | 'completed' | 'in_progress';
}

interface RecentActivityProps {
  activities?: Activity[];
  loading?: boolean;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ 
  activities = [], 
  loading = false 
}) => {
  const { t, language } = useI18n();
  const navigate = useNavigate();

  const getLocale = () => {
    switch(language) {
      case 'es': return es;
      case 'fr': return fr;
      case 'pt': return pt;
      default: return enUS;
    }
  };

  const getIcon = (type: Activity['type']) => {
    switch(type) {
      case 'ticket': return Ticket;
      case 'repair': return Wrench;
      case 'delivery': return Package;
      case 'client': return Users;
      default: return Clock;
    }
  };

  const getIconColor = (type: Activity['type']) => {
    switch(type) {
      case 'ticket': return 'text-blue-600 bg-blue-500/10';
      case 'repair': return 'text-purple-600 bg-purple-500/10';
      case 'delivery': return 'text-green-600 bg-green-500/10';
      case 'client': return 'text-orange-600 bg-orange-500/10';
      default: return 'text-gray-600 bg-gray-500/10';
    }
  };

  const getStatusBadge = (status?: Activity['status']) => {
    if (!status) return null;
    
    const variants: Record<string, { variant: 'default' | 'secondary' | 'outline', label: string }> = {
      pending: { variant: 'secondary', label: t.common.pending },
      completed: { variant: 'default', label: t.common.completed },
      in_progress: { variant: 'outline', label: t.repairs.inProgress },
    };

    const config = variants[status] || variants.pending;
    return (
      <Badge variant={config.variant} className="text-xs">
        {config.label}
      </Badge>
    );
  };

  if (loading) {
    return (
      <Card className="overflow-hidden border-2 shadow-md">
        <CardHeader className="bg-gradient-to-r from-accent/50 to-accent/20 border-b">
          <CardTitle className="text-lg font-bold">{t.dashboard.recentActivity}</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-3 animate-pulse">
                <div className="w-10 h-10 bg-muted rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-2 shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="bg-gradient-to-r from-accent/50 to-accent/20 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold">{t.dashboard.recentActivity}</CardTitle>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate('/tickets')}
            className="hover:bg-accent/50 transition-colors"
          >
            <span className="text-xs font-medium">{t.dashboard.viewAll}</span>
            <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {activities.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">{t.dashboard.noRecentActivity}</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {activities.slice(0, 6).map((activity) => {
              const Icon = getIcon(activity.type);
              const iconColor = getIconColor(activity.type);
              
              return (
                <div 
                  key={activity.id} 
                  className="p-4 hover:bg-accent/30 transition-all duration-200 cursor-pointer group"
                  onClick={() => {
                    if (activity.type === 'ticket') navigate('/tickets');
                    if (activity.type === 'repair') navigate('/repairs');
                    if (activity.type === 'delivery') navigate('/deliveries');
                    if (activity.type === 'client') navigate('/clients');
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2.5 rounded-lg ${iconColor} group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                          {activity.title}
                        </h4>
                        {getStatusBadge(activity.status)}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                        {activity.description}
                      </p>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>
                          {format(activity.timestamp, "PPp", { locale: getLocale() })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
