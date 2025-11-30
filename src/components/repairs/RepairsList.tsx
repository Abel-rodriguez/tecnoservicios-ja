
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench } from 'lucide-react';
import { RepairCard } from './RepairCard';
import { useI18n } from '@/contexts/I18nContext';

interface RepairsListProps {
  repairs: any[];
  onViewDetails?: (repair: any) => void;
  onEditRepair?: (repair: any) => void;
  onDeleteRepair?: (repair: any) => void;
  deletingId?: number;
  isLoading?: boolean;
}

export function RepairsList({ repairs, onViewDetails, onEditRepair, onDeleteRepair, deletingId, isLoading }: RepairsListProps) {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg md:text-xl flex items-center">
            <Wrench className="mr-2 h-5 w-5" />
            {t.repairs.repairHistory}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Loading Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="animate-pulse space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-3 bg-muted rounded w-2/3"></div>
                    <div className="h-20 bg-muted rounded"></div>
                    <div className="h-8 bg-muted rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (repairs.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg md:text-xl flex items-center">
            <Wrench className="mr-2 h-5 w-5" />
            {t.repairs.repairHistory}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-full bg-muted p-4">
                <Wrench className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-medium">{t.repairs.noRepairsFound}</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  {t.repairs.noRepairsFoundDescription}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg md:text-xl flex items-center">
          <Wrench className="mr-2 h-5 w-5" />
          {t.repairs.repairHistory}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Grid de tarjetas para todas las vistas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repairs.map((repair: any) => (
            <RepairCard 
              key={repair?.detalle_id} 
              repair={repair}
              onViewDetails={onViewDetails}
              onEditRepair={onEditRepair}
              onDeleteRepair={onDeleteRepair}
              isDeleting={deletingId === repair.detalle_id}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
