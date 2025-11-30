
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Monitor, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface EquipmentStatsProps {
  totalEquipment: number;
  equipmentWithFaults: number;
  equipmentWorking: number;
  newEquipmentThisMonth: number;
  isLoading?: boolean;
}

export function EquipmentStats({ 
  totalEquipment, 
  equipmentWithFaults, 
  equipmentWorking, 
  newEquipmentThisMonth,
  isLoading = false 
}: EquipmentStatsProps) {
  const { t } = useI18n();
  
  const stats = [
    {
      title: t.equipment.totalEquipment,
      value: totalEquipment,
      icon: Monitor,
      description: t.equipment.equipmentList,
      color: 'text-blue-600'
    },
    {
      title: t.equipment.equipmentWithFaults,
      value: equipmentWithFaults,
      icon: AlertTriangle,
      description: t.dashboard.needsAttention,
      color: 'text-red-600'
    },
    {
      title: t.equipment.equipmentWorking,
      value: equipmentWorking,
      icon: CheckCircle,
      description: t.equipment.withoutFaults,
      color: 'text-green-600'
    },
    {
      title: t.equipment.newEquipmentThisMonth,
      value: newEquipmentThisMonth,
      icon: TrendingUp,
      description: t.clients.recentRegistrations,
      color: 'text-purple-600'
    }
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="p-3 sm:p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold">
                  {stat.value.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </div>
              <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
