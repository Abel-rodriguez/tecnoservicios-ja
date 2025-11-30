import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Wrench, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface RepairStatsProps {
  totalRepairs: number;
  completedRepairs: number;
  pendingRepairs: number;
  delayedRepairs: number;
  isLoading?: boolean;
}

export function RepairStats({ 
  totalRepairs = 0, 
  completedRepairs = 0, 
  pendingRepairs = 0,
  delayedRepairs = 0,
  isLoading = false 
}: RepairStatsProps) {
  const { t } = useI18n();

  const stats = [
    {
      title: t.repairs.totalRepairs || 'Total Reparaciones',
      value: totalRepairs || 0,
      icon: Wrench,
      description: t.repairs.allRepairs || 'Reparaciones registradas',
      color: 'text-blue-600'
    },
    {
      title: t.repairs.completed || 'Completadas',
      value: completedRepairs || 0,
      icon: CheckCircle,
      description: t.repairs.completed || 'Reparaciones finalizadas',
      color: 'text-green-600'
    },
    {
      title: t.repairs.inProgress || 'En Proceso',
      value: pendingRepairs || 0,
      icon: Clock,
      description: t.repairs.inProgress || 'Reparaciones pendientes',
      color: 'text-orange-600'
    },
    {
      title: t.repairs.delayed || 'Demoradas',
      value: delayedRepairs || 0,
      icon: AlertTriangle,
      description: t.repairs.delayed || 'Más de 7 días',
      color: 'text-red-600'
    }
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-muted rounded w-1/2 mb-2"></div>
                <div className="h-3 bg-muted rounded w-full"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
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
