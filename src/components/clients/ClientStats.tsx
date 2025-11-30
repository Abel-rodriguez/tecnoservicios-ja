
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserPlus, Clock, TrendingUp } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface ClientStatsProps {
  totalClients: number;
  newClientsThisMonth: number;
  activeClients: number;
  isLoading?: boolean;
}

export function ClientStats({ 
  totalClients, 
  newClientsThisMonth, 
  activeClients, 
  isLoading = false 
}: ClientStatsProps) {
  const { t } = useI18n();

  const stats = [
    {
      title: t.clients.totalClients,
      value: totalClients,
      icon: Users,
      description: t.clients.registeredClients,
      color: 'text-blue-600'
    },
    {
      title: t.clients.newThisMonth,
      value: newClientsThisMonth,
      icon: UserPlus,
      description: t.clients.recentRegistrations,
      color: 'text-green-600'
    },
    {
      title: t.clients.activeClients,
      value: activeClients,
      icon: TrendingUp,
      description: t.clients.servicesActive,
      color: 'text-purple-600'
    }
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="p-4 md:p-6">
              <div className="animate-pulse">
                <div className="h-3 md:h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-6 md:h-8 bg-muted rounded w-1/2 mb-2"></div>
                <div className="h-2 md:h-3 bg-muted rounded w-full"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="p-3 sm:p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs md:text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-xl md:text-2xl font-bold">
                  {stat.value.toLocaleString()}
                </p>
                <p className="text-[10px] md:text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </div>
              <div className={`p-2 md:p-3 rounded-lg bg-muted ${stat.color}`}>
                <stat.icon className="h-4 w-4 md:h-5 md:w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
