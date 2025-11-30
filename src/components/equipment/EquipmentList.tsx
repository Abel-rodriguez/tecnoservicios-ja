import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EquipmentCard } from './EquipmentCard';
import { CompactEquipmentList } from './CompactEquipmentList';
import { MobileEquipmentList } from '@/components/mobile/MobileEquipmentList';
import { PaginationControls } from '@/components/common/PaginationControls';
import { usePagination } from '@/hooks/usePagination';
import { Monitor } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface Equipment {
  elec_id: number;
  elec_nombre_obj: string;
  cliente?: {
    cli_nombre: string;
  };
  modelo?: string;
  numero_serie?: string;
  elec_ubicacion?: string;
  elec_falla?: string;
  año_fabricacion?: number;
  created_at?: string;
  creador?: {
    username: string;
    nombre: string;
    apellido: string;
  };
}

interface EquipmentListProps {
  equipment: Equipment[];
  onEdit: (equipment: Equipment) => void;
  onDelete: (id: number) => void;
  onView?: (equipment: Equipment) => void;
  isLoading?: boolean;
  searchTerm?: string;
  deletingId?: number;
  isCompact?: boolean;
}

export function EquipmentList({ 
  equipment, 
  onEdit, 
  onDelete,
  onView,
  isLoading = false, 
  searchTerm = '',
  deletingId,
  isCompact = false
}: EquipmentListProps) {
  const { t } = useI18n();
  const pagination = usePagination({ data: equipment, itemsPerPage: 12 });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t.equipment.equipmentList}</CardTitle>
          <CardDescription>{t.equipment.loadingEquipment}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="animate-pulse space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-3 bg-muted rounded w-2/3"></div>
                    <div className="h-16 bg-muted rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (equipment.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t.equipment.equipmentList}</CardTitle>
          <CardDescription>
            {searchTerm 
              ? `${t.equipment.noEquipmentFound} "${searchTerm}"`
              : t.equipment.noEquipmentRegistered
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Monitor className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              {searchTerm 
                ? t.equipment.tryDifferentSearch
                : t.equipment.startAddingEquipment
              }
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base md:text-lg">{t.equipment.equipmentList}</CardTitle>
        <CardDescription className="text-sm">
          {equipment.length} {equipment.length === 1 ? t.equipment.newEquipment.slice(0, -1) : t.equipment.equipmentFound}
          {searchTerm && ` ${t.dashboard.resultsFound}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Mobile View */}
        <div className="md:hidden">
          <MobileEquipmentList
            equipment={pagination.currentData}
            onViewEquipment={onView}
            onEditEquipment={onEdit}
            onDeleteEquipment={onDelete}
            deletingId={deletingId}
            isLoading={isLoading}
          />
        </div>

        {/* Desktop View */}
        <div className="hidden md:block">
          {isCompact ? (
            <CompactEquipmentList
              equipment={pagination.currentData}
              onEdit={onEdit}
              onDelete={onDelete}
              onView={onView}
              deletingId={deletingId}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pagination.currentData.map((equip) => (
                <EquipmentCard
                  key={equip.elec_id}
                  equipment={equip}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onView={onView}
                  isDeleting={deletingId === equip.elec_id}
                />
              ))}
            </div>
          )}
        </div>
        
        <PaginationControls
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={pagination.goToPage}
          hasNextPage={pagination.hasNextPage}
          hasPreviousPage={pagination.hasPreviousPage}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          totalItems={pagination.totalItems}
        />
      </CardContent>
    </Card>
  );
}
