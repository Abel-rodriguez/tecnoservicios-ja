import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MobileStatsCard } from './MobileStatsCard';
import { useI18n } from '@/contexts/I18nContext';
import { 
  Wrench, 
  User, 
  DollarSign, 
  TrendingUp,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from 'recharts';

interface MobileStatsViewProps {
  repairs?: any[];
  clients?: any[];
  tickets?: any[];
  isLoading?: boolean;
}

export const MobileStatsView: React.FC<MobileStatsViewProps> = ({
  repairs = [],
  clients = [],
  tickets = [],
  isLoading = false,
}) => {
  const { t } = useI18n();

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    if (isLoading) return null;

    const totalRepairs = repairs.length;
    const completedRepairs = repairs.filter((rep: any) => rep.rep_fecha_fin).length;
    const totalClients = clients.length;
    const completionRate = totalRepairs > 0 ? ((completedRepairs / totalRepairs) * 100).toFixed(1) : '0';

    // Calculate monthly growth
    const thisMonth = new Date().getMonth();
    const lastMonth = thisMonth - 1;
    
    const thisMonthRepairs = repairs.filter((rep: any) => 
      new Date(rep.rep_fecha_inicio).getMonth() === thisMonth
    ).length;
    
    const lastMonthRepairs = repairs.filter((rep: any) => 
      new Date(rep.rep_fecha_inicio).getMonth() === lastMonth
    ).length;

    const monthlyGrowth = lastMonthRepairs > 0 
      ? (((thisMonthRepairs - lastMonthRepairs) / lastMonthRepairs) * 100).toFixed(1)
      : '0';

    return {
      totalRepairs,
      totalRevenue: completedRepairs * 150, // Estimated revenue
      totalClients,
      completionRate,
      monthlyGrowth,
      thisMonthRepairs,
      lastMonthRepairs
    };
  }, [repairs, clients, isLoading]);

  // Process data for charts
  const chartData = useMemo(() => {
    if (isLoading || !repairs.length) return null;

    // Equipment type distribution
    const equipmentTypes = repairs.reduce((acc: any, rep: any) => {
      const type = rep.elec_nombre_obj || 'No especificado';
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});

    const equipmentData = Object.entries(equipmentTypes)
      .map(([name, value]: [string, any]) => ({ name, value }))
      .slice(0, 4);

    // Status distribution
    const statusData = [
      { name: 'Completadas', value: repairs.filter((r: any) => r.rep_fecha_fin).length },
      { name: 'En progreso', value: repairs.filter((r: any) => !r.rep_fecha_fin).length },
    ];

    return { equipmentData, statusData };
  }, [repairs, isLoading]);

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-muted animate-pulse rounded-lg h-24"></div>
          ))}
        </div>
      </div>
    );
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="space-y-4 p-3 pb-24">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <MobileStatsCard
          title={t.stats.totalRepairs}
          value={summaryStats?.totalRepairs || 0}
          icon={Wrench}
          trend={{
            value: `${summaryStats?.monthlyGrowth}%`,
            isPositive: Number(summaryStats?.monthlyGrowth) >= 0
          }}
        />
        
        <MobileStatsCard
          title={t.clients.totalClients}
          value={summaryStats?.totalClients || 0}
          icon={User}
          subtitle="Clientes"
        />
        
        <MobileStatsCard
          title="Ingresos"
          value={`$${summaryStats?.totalRevenue?.toLocaleString() || 0}`}
          icon={DollarSign}
          subtitle="Estimados"
        />
        
        <MobileStatsCard
          title="Finalización"
          value={`${summaryStats?.completionRate}%`}
          icon={TrendingUp}
          subtitle="Completadas"
        />
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-3 gap-2">
        <Card>
          <CardContent className="p-2 text-center">
            <CheckCircle className="h-4 w-4 text-green-600 mx-auto mb-1" />
            <div className="text-xs font-semibold text-green-600">
              {repairs.filter((r: any) => r.rep_fecha_fin).length}
            </div>
            <div className="text-[10px] text-muted-foreground">Completadas</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-2 text-center">
            <Clock className="h-4 w-4 text-blue-600 mx-auto mb-1" />
            <div className="text-xs font-semibold text-blue-600">
              {repairs.filter((r: any) => !r.rep_fecha_fin).length}
            </div>
            <div className="text-[10px] text-muted-foreground">En progreso</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-2 text-center">
            <Package className="h-4 w-4 text-purple-600 mx-auto mb-1" />
            <div className="text-xs font-semibold text-purple-600">
              {summaryStats?.thisMonthRepairs || 0}
            </div>
            <div className="text-[10px] text-muted-foreground">Este mes</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {chartData && (
        <>
          {/* Equipment Distribution */}
          <Card>
            <CardHeader className="pb-2 px-3 pt-3">
              <CardTitle className="text-sm">Reparaciones por tipo</CardTitle>
            </CardHeader>
            <CardContent className="px-3 pb-3">
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData.equipmentData}
                      cx="50%"
                      cy="50%"
                      outerRadius={50}
                      fill="#8884d8"
                      dataKey="value"
                      nameKey="name"
                    >
                      {chartData.equipmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 space-y-1">
                {chartData.equipmentData.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-2.5 h-2.5 rounded-full shrink-0" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="truncate max-w-[120px]">{item.name}</span>
                    </div>
                    <span className="font-medium shrink-0">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Status Distribution */}
          <Card>
            <CardHeader className="pb-2 px-3 pt-3">
              <CardTitle className="text-sm">Estado de reparaciones</CardTitle>
            </CardHeader>
            <CardContent className="px-3 pb-3">
              <div className="h-28">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData.statusData}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};