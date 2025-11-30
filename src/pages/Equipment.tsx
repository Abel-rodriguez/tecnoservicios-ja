import React, { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import {
  useUpdateElectrodomestico,
  useDeleteElectrodomestico,
} from '@/hooks/useSimplifiedApi';
import { usePaginatedElectrodomesticos, useElectrodomesticosStats } from '@/hooks/usePaginatedElectrodomesticos';
import { PaginationControls } from '@/components/common/PaginationControls';
import { EquipmentStats } from '@/components/equipment/EquipmentStats';
import { EquipmentFilters } from '@/components/equipment/EquipmentFilters';
import { EquipmentList } from '@/components/equipment/EquipmentList';
import { EquipmentDetailsModal } from '@/components/equipment/EquipmentDetailsModal';
import EditEquipmentModal from '@/components/equipment/EditEquipmentModal';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { ViewModeToggle } from '@/components/common/ViewModeToggle';
import { useViewMode } from '@/hooks/useViewMode';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';
import { useIsMobile } from '@/hooks/use-mobile';

const Equipment: React.FC = () => {
  const { t } = useI18n();
  const { canEditEquipment } = useOptimizedPermissions();
  const isMobile = useIsMobile();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('nombre');
  const [currentPage, setCurrentPage] = useState(1);
  const { isCompact, toggleViewMode } = useViewMode('equipmentViewMode');
  
  // Use compact view automatically on mobile
  const shouldUseCompact = isMobile || isCompact;
  
  const [clientFilter, setClientFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const [equipmentIdFilter, setEquipmentIdFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  
  const {
    data: equipmentData,
    isLoading,
    isError,
    refetch
  } = usePaginatedElectrodomesticos(searchTerm, statusFilter, locationFilter, dateFilter, equipmentIdFilter, sortBy, currentPage);
  
  const { data: equipmentStats } = useElectrodomesticosStats();
  
  const equipment = React.useMemo(() => {
    if (!equipmentData?.data) return [];
    return equipmentData.data;
  }, [equipmentData]);
  
  const updateElectrodomesticoMutation = useUpdateElectrodomestico();
  const deleteElectrodomesticoMutation = useDeleteElectrodomestico();

  // Dialog and form states
  const [editingEquipment, setEditingEquipment] = useState<any>(null);
  const [deletingId, setDeletingId] = useState<number | undefined>();
  const [equipmentToDelete, setEquipmentToDelete] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  // View details states
  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  console.log("Equipment data:", equipment);

  // Los filtros y ordenamiento ya vienen aplicados del servidor
  const processedEquipment = useMemo(() => {
    if (!Array.isArray(equipment)) return [];
    return equipment;
  }, [equipment]);

  const handleEditEquipment = (equip: any) => {
    setSelectedEquipment(equip);
    setIsEditModalOpen(true);
  };

  const handleDeleteEquipment = async (id: number) => {
    const equipment = processedEquipment.find(e => e.elec_id === id);
    if (equipment) {
      setEquipmentToDelete(equipment);
      setShowDeleteDialog(true);
    }
  };

  const confirmDelete = async () => {
    if (!equipmentToDelete) return;
    
    try {
      setDeletingId(equipmentToDelete.elec_id);
      await deleteElectrodomesticoMutation.mutateAsync(equipmentToDelete.elec_id);
      toast.success(t.equipment.equipmentDeleted);
      setShowDeleteDialog(false);
      setEquipmentToDelete(null);
    } catch (error) {
      console.error("Error al eliminar equipo:", error);
      toast.error(t.messages.error.generic);
    } finally {
      setDeletingId(undefined);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setSortBy('nombre');
    setClientFilter('');
    setDateFilter('all');
    setEquipmentIdFilter('');
    setLocationFilter('all');
  };

  const handleRefresh = () => {
    refetch();
    toast.success(t.messages.success.dataRefreshed);
  };

  const handleViewEquipment = (equip: any) => {
    setSelectedEquipment(equip);
    setIsDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => {
    setSelectedEquipment(null);
    setIsDetailsModalOpen(false);
  };

  if (isError) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg text-red-500">{t.equipment.errorLoadingEquipment}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <OfflineDataBanner module="Equipos" />

      {/* Header */}
      <div className="flex flex-col space-y-3 md:space-y-0 md:flex-row md:justify-between md:items-start">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-bold">
            {t.equipment.title}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            {t.equipment.equipmentDetails}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          {!isMobile && <ViewModeToggle isCompact={isCompact} onToggle={toggleViewMode} />}
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            {t.common.refresh}
          </Button>
        </div>
      </div>

      {/* Statistics - Hidden on mobile */}
      <div className="hidden md:block">
        <EquipmentStats 
          totalEquipment={equipmentStats?.totalEquipment || 0}
          equipmentWithFaults={equipmentStats?.withFaults || 0}
          equipmentWorking={(equipmentStats?.totalEquipment || 0) - (equipmentStats?.withFaults || 0)}
          newEquipmentThisMonth={equipmentStats?.addedThisMonth || 0}
          isLoading={isLoading}
        />
      </div>

      {/* Filters */}
      <EquipmentFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onClearFilters={handleClearFilters}
        clientFilter={clientFilter}
        onClientFilterChange={setClientFilter}
        dateFilter={dateFilter}
        onDateFilterChange={setDateFilter}
        equipmentIdFilter={equipmentIdFilter}
        onEquipmentIdFilterChange={setEquipmentIdFilter}
        locationFilter={locationFilter}
        onLocationFilterChange={setLocationFilter}
      />

      {/* Equipment List */}
      <EquipmentList 
        equipment={processedEquipment}
        onEdit={handleEditEquipment}
        onDelete={handleDeleteEquipment}
        onView={handleViewEquipment}
        deletingId={deletingId}
        isLoading={isLoading}
        searchTerm={searchTerm}
        isCompact={shouldUseCompact}
      />
      
      {!isLoading && processedEquipment.length > 0 && equipmentData && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={equipmentData.totalPages}
          onPageChange={setCurrentPage}
          hasNextPage={currentPage < equipmentData.totalPages}
          hasPreviousPage={currentPage > 1}
          startIndex={(currentPage - 1) * 12 + 1}
          endIndex={Math.min(currentPage * 12, equipmentData.count)}
          totalItems={equipmentData.count}
        />
      )}

      {/* Equipment Details Modal */}
      <EquipmentDetailsModal
        equipment={selectedEquipment}
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
      />

      {/* Equipment Edit Modal */}
      <EditEquipmentModal
        equipment={selectedEquipment}
        open={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
        title={t.equipment.confirmDeleteEquipment || "¿Eliminar electrodoméstico?"}
        description="Esta acción eliminará PERMANENTEMENTE este electrodoméstico junto con sus reparaciones, entregas y abonos asociados."
        itemName={equipmentToDelete?.elec_nombre_obj}
        isLoading={deleteElectrodomesticoMutation.isPending}
      />
    </div>
  );
};

export default Equipment;
