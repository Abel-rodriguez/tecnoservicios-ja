import React from 'react';
import { MobileEquipmentCard } from './MobileEquipmentCard';
import { useI18n } from '@/contexts/I18nContext';
import { Monitor } from 'lucide-react';

interface MobileEquipmentListProps {
  equipment: any[];
  onViewEquipment?: (equipment: any) => void;
  onEditEquipment?: (equipment: any) => void;
  onDeleteEquipment?: (id: number) => void;
  deletingId?: number;
  isLoading?: boolean;
}

export const MobileEquipmentList: React.FC<MobileEquipmentListProps> = ({
  equipment,
  onViewEquipment,
  onEditEquipment,
  onDeleteEquipment,
  deletingId,
  isLoading = false,
}) => {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-muted animate-pulse rounded-lg h-48"></div>
        ))}
      </div>
    );
  }

  if (equipment.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Monitor className="h-12 w-12 text-muted-foreground opacity-50 mb-4" />
        <h3 className="text-lg font-medium mb-2">No hay equipos</h3>
        <p className="text-muted-foreground text-sm">
          No se encontraron equipos para mostrar
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {equipment.map((equip) => (
        <MobileEquipmentCard
          key={equip.elec_id}
          equipment={equip}
          onView={onViewEquipment}
          onEdit={onEditEquipment}
          onDelete={onDeleteEquipment}
          isDeleting={deletingId === equip.elec_id}
        />
      ))}
    </div>
  );
};