import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  AreaChart, 
  Area,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  ComposedChart,
  Line
} from 'recharts';
import { TrendingUp, DollarSign, Package, Activity } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface BusinessTrendsChartProps {
  reparaciones: any[];
  entregas: any[];
  tickets: any[];
}

export function BusinessTrendsChart({ reparaciones, entregas, tickets }: BusinessTrendsChartProps) {
  const { t } = useI18n();

  const businessData = useMemo(() => {
    // Get last 12 months
    const now = new Date();
    const monthlyData = Array.from({ length: 12 }, (_, i) => {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      return {
        month: monthDate.toLocaleDateString('es', { month: 'short', year: 'numeric' }),
        repairs: 0,
        deliveries: 0,
        revenue: 0,
        tickets: 0,
        date: monthDate
      };
    }).reverse();

    // Count repairs per month
    reparaciones?.forEach((rep: any) => {
      const repDate = new Date(rep.rep_fecha_inicio);
      const monthIndex = monthlyData.findIndex(m => 
        m.date.getMonth() === repDate.getMonth() &&
        m.date.getFullYear() === repDate.getFullYear()
      );
      if (monthIndex !== -1) {
        monthlyData[monthIndex].repairs++;
      }
    });

    // Count deliveries and revenue per month
    entregas?.forEach((entrega: any) => {
      const entregaDate = new Date(entrega.fecha_entrega);
      const monthIndex = monthlyData.findIndex(m => 
        m.date.getMonth() === entregaDate.getMonth() &&
        m.date.getFullYear() === entregaDate.getFullYear()
      );
      if (monthIndex !== -1) {
        monthlyData[monthIndex].deliveries++;
        monthlyData[monthIndex].revenue += entrega.monto_pagado || 0;
      }
    });

    // Count tickets per month
    tickets?.forEach((ticket: any) => {
      const ticketDate = new Date(ticket.tic_fecha);
      const monthIndex = monthlyData.findIndex(m => 
        m.date.getMonth() === ticketDate.getMonth() &&
        m.date.getFullYear() === ticketDate.getFullYear()
      );
      if (monthIndex !== -1) {
        monthlyData[monthIndex].tickets++;
      }
    });

    return monthlyData;
  }, [reparaciones, entregas, tickets]);

  // Calculate summary stats
  const summaryStats = useMemo(() => {
    const totalRevenue = entregas?.reduce((sum: number, e: any) => sum + (e.monto_pagado || 0), 0) || 0;
    const avgTicketValue = tickets?.length > 0 ? totalRevenue / tickets.length : 0;
    const completionRate = tickets?.length > 0 ? (entregas?.length || 0) / tickets.length * 100 : 0;

    // Calculate last 2 months for growth
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    
    const thisMonthRevenue = entregas?.filter((e: any) => 
      new Date(e.fecha_entrega) >= thisMonth
    ).reduce((sum: number, e: any) => sum + (e.monto_pagado || 0), 0) || 0;

    const lastMonthRevenue = entregas?.filter((e: any) => {
      const date = new Date(e.fecha_entrega);
      return date >= lastMonth && date < thisMonth;
    }).reduce((sum: number, e: any) => sum + (e.monto_pagado || 0), 0) || 0;

    const revenueGrowth = lastMonthRevenue > 0 
      ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1)
      : '0';

    return {
      totalRevenue,
      avgTicketValue,
      completionRate,
      revenueGrowth: parseFloat(revenueGrowth),
      thisMonthRevenue,
      lastMonthRevenue
    };
  }, [reparaciones, entregas, tickets]);

  const isPositiveGrowth = summaryStats.revenueGrowth >= 0;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t.stats.businessTrendsImproved?.monthlyRevenue || 'Ingresos Mensuales'}
                </p>
                <p className="text-2xl font-bold">
                  ${summaryStats.thisMonthRevenue.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t.stats.businessTrendsImproved?.revenueGrowth || 'Crecimiento'}
                </p>
                <p className={`text-2xl font-bold ${isPositiveGrowth ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositiveGrowth ? '+' : ''}{summaryStats.revenueGrowth}%
                </p>
              </div>
              <div className={`p-3 rounded-lg ${isPositiveGrowth ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                <TrendingUp className={`h-6 w-6 ${isPositiveGrowth ? 'text-green-600' : 'text-red-600'}`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t.stats.businessTrendsImproved?.averageTicketValue || 'Valor Promedio'}
                </p>
                <p className="text-2xl font-bold">
                  ${summaryStats.avgTicketValue.toFixed(0)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t.stats.businessTrendsImproved?.serviceEfficiency || 'Eficiencia'}
                </p>
                <p className="text-2xl font-bold">
                  {summaryStats.completionRate.toFixed(1)}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <Activity className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {t.stats.businessTrendsImproved?.monthlyRevenue || 'Ingresos Mensuales'}
            </CardTitle>
            <CardDescription>Evolución de ingresos en los últimos 12 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={businessData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="month" 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                    formatter={(value: any) => ['$' + value.toLocaleString(), 'Ingresos']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="hsl(var(--primary))" 
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Repairs vs Deliveries */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {t.stats.businessTrendsImproved?.repairsVsDeliveries || 'Reparaciones vs Entregas'}
            </CardTitle>
            <CardDescription>Comparación mensual de servicios</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={businessData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="month" 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar 
                    dataKey="repairs" 
                    fill="#3b82f6" 
                    name={t.stats.businessTrendsImproved?.repairs || 'Reparaciones'}
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar 
                    dataKey="deliveries" 
                    fill="#10b981" 
                    name={t.stats.businessTrendsImproved?.deliveries || 'Entregas'}
                    radius={[8, 8, 0, 0]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="tickets" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    name="Tickets"
                    dot={{ fill: '#8b5cf6', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
