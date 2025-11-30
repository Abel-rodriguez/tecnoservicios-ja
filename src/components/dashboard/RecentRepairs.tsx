
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import RepairStatusBadge from '@/components/repairs/RepairStatusBadge';
import { useI18n } from '@/contexts/I18nContext';

interface RepairData {
  rep_id: number;
  cli_nombre?: string;
  elec_nombre_obj?: string;
  estado_actual?: string;
}

interface RecentRepairsProps {
  repairsData: RepairData[] | undefined;
  loading: boolean;
  onViewAll: () => void;
}

export const RecentRepairs: React.FC<RecentRepairsProps> = ({ 
  repairsData, 
  loading, 
  onViewAll 
}) => {
  const { t } = useI18n();

  return (
    <Card className="bg-card text-card-foreground border-border">
      <CardHeader className="flex flex-col space-y-2 md:space-y-0 md:flex-row md:items-center md:justify-between border-b border-border">
        <CardTitle className="text-base md:text-lg text-foreground">{t.dashboard.recentRepairs}</CardTitle>
        <Button variant="link" className="text-primary hover:text-primary/80 text-sm self-start md:self-auto" onClick={onViewAll}>
          {t.dashboard.viewAll}
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border hover:bg-muted/50">
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm">{t.table.id}</TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm">{t.table.client}</TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm hidden md:table-cell">{t.table.equipment}</TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm hidden sm:table-cell">{t.dashboard.startDate}</TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm">{t.table.status}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 md:py-8 text-muted-foreground text-sm">
                    {t.table.loading}
                  </TableCell>
                </TableRow>
              ) : repairsData && repairsData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 md:py-8 text-muted-foreground text-sm">
                    {t.dashboard.noRecentRepairs}
                  </TableCell>
                </TableRow>
              ) : (
                repairsData && repairsData.slice(0, 5).map((repair: any) => {
                  // Get current status - now it's a string
                  let status = 'Pendiente';
                  if (repair.estado_actual) {
                    switch(repair.estado_actual) {
                      case 'Completado':
                        status = 'Completada';
                        break;
                      case 'Diagnóstico':
                        status = 'Diagnóstico';
                        break;
                      case 'Cancelado':
                        status = 'Retrasada';
                        break;
                      case 'En reparación':
                        status = 'En Proceso';
                        break;
                    }
                  }
                  
                  // Format date
                  const formatDate = (dateStr: string) => {
                    if (!dateStr) return t.table.noData;
                    const date = new Date(dateStr);
                    return date.toLocaleDateString('es-ES', { 
                      day: '2-digit', 
                      month: 'short' 
                    });
                  };
                  
                  return (
                    <TableRow key={repair.rep_id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <TableCell className="font-medium text-foreground text-xs md:text-sm">
                        #{String(repair.rep_id).padStart(3, '0')}
                      </TableCell>
                      <TableCell className="text-foreground text-xs md:text-sm">
                        <div className="truncate max-w-[120px] md:max-w-none">
                          {repair.cli_nombre || t.table.noData}
                        </div>
                      </TableCell>
                      <TableCell className="text-foreground text-xs md:text-sm hidden md:table-cell">
                        <div className="truncate max-w-[150px]">
                          {repair.elec_nombre_obj || t.table.noData}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs md:text-sm hidden sm:table-cell">
                        {formatDate(repair.rep_fecha_inicio)}
                      </TableCell>
                      <TableCell>
                        <RepairStatusBadge status={status} />
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentRepairs;
