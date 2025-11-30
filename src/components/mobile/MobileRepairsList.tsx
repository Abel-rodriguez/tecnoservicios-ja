import React from 'react';
import { MobileRepairCard } from './MobileRepairCard';
import { useI18n } from '@/contexts/I18nContext';
import { Wrench } from 'lucide-react';

interface MobileRepairsListProps {
  repairs: any[];
  onViewRepair?: (repair: any) => void;
  onEditRepair?: (repair: any) => void;
  isLoading?: boolean;
}

export const MobileRepairsList: React.FC<MobileRepairsListProps> = ({
  repairs,
  onViewRepair,
  onEditRepair,
  isLoading = false,
}) => {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-muted animate-pulse rounded-lg h-40"></div>
        ))}
      </div>
    );
  }

  if (repairs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Wrench className="h-12 w-12 text-muted-foreground opacity-50 mb-4" />
        <h3 className="text-lg font-medium mb-2">No hay reparaciones</h3>
        <p className="text-muted-foreground text-sm">
          No se encontraron reparaciones para mostrar
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {repairs.map((repair) => (
        <MobileRepairCard
          key={repair.rep_id || repair.tic_id}
          repair={repair}
          onView={onViewRepair}
          onEdit={onEditRepair}
        />
      ))}
    </div>
  );
};