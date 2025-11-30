
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface DeliveryStatsProps {
  entregas: any[];
}

export function DeliveryStats({ entregas }: DeliveryStatsProps) {
  const { t } = useI18n();
  const totalEntregas = entregas.length;
  const entregasHoy = entregas.filter(e => {
    const hoy = new Date();
    const fechaRep = e.reparacion?.rep_fecha_fin ? new Date(e.reparacion.rep_fecha_fin) : null;
    return fechaRep && fechaRep.toDateString() === hoy.toDateString();
  }).length;

  const entregasEstaSemana = entregas.filter(e => {
    const fechaRep = e.reparacion?.rep_fecha_fin ? new Date(e.reparacion.rep_fecha_fin) : null;
    if (!fechaRep) return false;
    const hoy = new Date();
    const inicioSemana = new Date(hoy.setDate(hoy.getDate() - hoy.getDay()));
    return fechaRep >= inicioSemana;
  }).length;

  const stats = [
    {
      title: t.deliveries.totalReady,
      value: totalEntregas,
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/30"
    },
    {
      title: t.deliveries.completedToday,
      value: entregasHoy,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/30"
    },
    {
      title: t.deliveries.thisWeek,
      value: entregasEstaSemana,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/30"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent className="p-3 sm:p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-xl md:text-2xl font-bold text-card-foreground">
                  {stat.value}
                </p>
              </div>
              <div className={`p-2 md:p-3 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`w-4 h-4 md:w-6 md:h-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
