import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface RepairStatusHistoryProps {
  repairId: number;
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Completada':
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case 'Irreparable':
    case 'Presupuesto Rechazado':
      return <XCircle className="h-4 w-4 text-red-600" />;
    case 'Repuesto No Disponible':
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    default:
      return <Clock className="h-4 w-4 text-blue-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completada':
      return 'bg-green-50 text-green-700 border-green-200';
    case 'Irreparable':
    case 'Presupuesto Rechazado':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'Repuesto No Disponible':
      return 'bg-yellow-50 text-yellow-700 border-yellow-200';
    default:
      return 'bg-blue-50 text-blue-700 border-blue-200';
  }
};

export function RepairStatusHistory({ repairId }: RepairStatusHistoryProps) {
  const { data: statusHistory, isLoading } = useQuery({
    queryKey: ['repair_status_history', repairId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reparacion_estado')
        .select(`
          *,
          estado:est_rep_id!inner (
            est_rep_id,
            est_rep_estado
          )
        `)
        .eq('rep_id', repairId)
        .order('fecha_cambio', { ascending: false });

      if (error) {
        console.error('Error fetching status history:', error);
        throw error;
      }

      return data || [];
    },
    enabled: !!repairId
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Historial de Estados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Historial de Estados</CardTitle>
      </CardHeader>
      <CardContent>
        {statusHistory && statusHistory.length > 0 ? (
          <div className="space-y-3">
            {statusHistory.map((entry, index) => (
              <div key={`${entry.rep_id}-${entry.est_rep_id}-${entry.fecha_cambio}`} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(entry.estado.est_rep_estado)}
                  <div>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getStatusColor(entry.estado.est_rep_estado)}`}
                    >
                      {entry.estado.est_rep_estado}
                    </Badge>
                    {index === 0 && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        (Actual)
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {format(new Date(entry.fecha_cambio), 'dd/MM/yy HH:mm', { locale: es })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No hay historial de estados disponible.
          </p>
        )}
      </CardContent>
    </Card>
  );
}