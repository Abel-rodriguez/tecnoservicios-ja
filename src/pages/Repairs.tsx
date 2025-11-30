
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Wrench, ArrowLeft, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { AddRepairForm } from '@/components/repairs/AddRepairForm';
import { RepairFilters } from '@/components/repairs/RepairFilters';
import { RepairsList } from '@/components/repairs/RepairsList';
import { CompactRepairList } from '@/components/repairs/CompactRepairList';
import { RepairDetailsModal } from '@/components/repairs/RepairDetailsModal';
import { EditRepairModal } from '@/components/repairs/EditRepairModal';
import { RepairStats } from '@/components/repairs/RepairStats';
import { ViewModeToggle } from '@/components/common/ViewModeToggle';
import { usePaginatedReparaciones, useReparacionesStats } from '@/hooks/usePaginatedReparaciones';
import { useDeleteReparacion } from '@/hooks/useSimplifiedApi';
import { useViewMode } from '@/hooks/useViewMode';
import { PaginationControls } from '@/components/common/PaginationControls';
import { useI18n } from '@/contexts/I18nContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';
import { useIsMobile } from '@/hooks/use-mobile';

const Repairs: React.FC = () => {
  const { t } = useI18n();
  const { canEditRepairs } = useOptimizedPermissions();
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('fecha_desc');
  const [currentPage, setCurrentPage] = useState(1);
  const {
    data: repairsData,
    isLoading,
    isError,
    refetch
  } = usePaginatedReparaciones(searchTerm, filterStatus, sortBy, currentPage);
  
  const { data: stats } = useReparacionesStats();
  
  const repairs = React.useMemo(() => {
    if (!repairsData?.data) return [];
    return repairsData.data;
  }, [repairsData]);
  const [selectedRepair, setSelectedRepair] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [editingRepair, setEditingRepair] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [fromTicket, setFromTicket] = useState(false);
  const [ticketId, setTicketId] = useState<number | null>(null);
  const { isCompact, toggleViewMode } = useViewMode('repairsViewMode');
  const [allRepairs, setAllRepairs] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [deletingId, setDeletingId] = useState<number | undefined>();
  const [repairToDelete, setRepairToDelete] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const deleteReparacionMutation = useDeleteReparacion();
  
  // Use compact view based on user preference only
  const shouldUseCompact = isCompact;

  // Handle navigation from tickets with repair details
  useEffect(() => {
    if (location.state?.openRepairDetails) {
      if (location.state.repairId) {
        const repair = repairs.find((r: any) => r.detalle_id === location.state.repairId);
        if (repair) {
          setSelectedRepair(repair);
          setIsDetailsModalOpen(true);
          setFromTicket(location.state.fromTicket || false);
          setTicketId(location.state.ticketId || null);
          
          if (location.state.allRepairs && location.state.allRepairs.length > 0) {
            const repairList = location.state.allRepairs.map((rep: any) => 
              repairs.find((r: any) => r.detalle_id === rep.detalle_id) || rep
            ).filter(Boolean);
            setAllRepairs(repairList);
            const index = repairList.findIndex((r: any) => r.detalle_id === location.state.repairId);
            setCurrentIndex(index >= 0 ? index : 0);
          }
        }
      }
      // Clear the state
      window.history.replaceState({}, document.title);
    }
  }, [location.state, repairs]);

  // Filtrar y ordenar reparaciones - ahora los filtros ya vienen aplicados del servidor
  const filteredRepairs = React.useMemo(() => {
    if (!Array.isArray(repairs)) return [];
    
    // Solo mantener filtros especiales que no están en el servidor
    let filtered = repairs.filter((repair: any) => {
      // Filtros específicos de estado que no están en el servidor
      if (filterStatus === 'in_progress') {
        return repair?.reparacion?.rep_fecha_fin === null;
      } else if (['Irreparable', 'Presupuesto Rechazado', 'Repuesto No Disponible'].includes(filterStatus)) {
        return repair?.estado_actual?.est_rep_estado === filterStatus;
      }
      
      return true; // Para 'all', 'completed', 'budget' ya vienen filtrados del servidor
    });

    return filtered;
  }, [repairs, filterStatus]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setFilterStatus('all');
    setSortBy('fecha_desc');
  };

  const handleViewDetails = (repair: any) => {
    setSelectedRepair(repair);
    setIsDetailsModalOpen(true);
  };

  const handleEditRepair = (repair: any) => {
    setEditingRepair(repair);
    setIsEditModalOpen(true);
  };

  const handleDeleteRepair = async (repair: any) => {
    setRepairToDelete(repair);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!repairToDelete) return;
    
    try {
      setDeletingId(repairToDelete.detalle_id);
      await deleteReparacionMutation.mutateAsync(repairToDelete.detalle_id);
      setShowDeleteDialog(false);
      setRepairToDelete(null);
    } catch (error) {
      console.error("Error al eliminar reparación:", error);
    } finally {
      setDeletingId(undefined);
    }
  };

  const handleCloseDetailsModal = () => {
    setSelectedRepair(null);
    setIsDetailsModalOpen(false);
    if (fromTicket) {
      setFromTicket(false);
      setAllRepairs([]);
    }
  };

  const handleBackToTicket = () => {
    navigate('/tickets', {
      state: {
        openTicketDetails: true,
        ticketId: ticketId
      }
    });
  };

  const handlePreviousRepair = () => {
    if (currentIndex > 0 && allRepairs.length > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedRepair(allRepairs[newIndex]);
    }
  };

  const handleNextRepair = () => {
    if (currentIndex < allRepairs.length - 1 && allRepairs.length > 0) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedRepair(allRepairs[newIndex]);
    }
  };

  const handleCloseEditModal = () => {
    setEditingRepair(null);
    setIsEditModalOpen(false);
  };

  const handleEditSuccess = () => {
    handleCloseEditModal();
    refetch(); // Refrescar datos después de editar
  };

  if (isError) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="rounded-full bg-destructive/10 p-4 w-fit mx-auto">
            <Wrench className="h-8 w-8 text-destructive" />
          </div>
          <div>
            <h3 className="text-lg font-medium">{t.repairs.errorLoadingRepairs}</h3>
            <p className="text-sm text-muted-foreground">
              {t.common.retry}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Back to Ticket Button */}
      {fromTicket && ticketId && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleBackToTicket}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.common.backToTicket || 'Volver al ticket'}
        </Button>
      )}

      <OfflineDataBanner module="Reparaciones" />
      
      {/* Header */}
      <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:justify-between md:items-start">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            {t.repairs.title}
          </h1>
          <p className="text-muted-foreground">
            {t.repairs.subtitle}
          </p>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={() => refetch()} 
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            {t.common.refresh}
          </Button>
          {!isMobile && <ViewModeToggle isCompact={isCompact} onToggle={toggleViewMode} />}
          {canEditRepairs && <AddRepairForm />}
        </div>
      </div>

      {/* Stats - Hidden on mobile */}
      <div className="hidden md:block">
        <RepairStats
          totalRepairs={stats?.totalRepairs ?? 0}
          completedRepairs={stats?.completedRepairs ?? 0}
          pendingRepairs={stats?.pendingRepairs ?? 0}
          delayedRepairs={stats?.delayedRepairs ?? 0}
          isLoading={isLoading}
        />
      </div>

      {/* Filtros */}
      <RepairFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filterStatus={filterStatus}
        onFilterStatusChange={setFilterStatus}
        sortBy={sortBy}
        onSortChange={setSortBy}
        totalResults={filteredRepairs.length}
        onClearFilters={handleClearFilters}
      />

      {/* Lista de Reparaciones */}
      {shouldUseCompact ? (
        <CompactRepairList
          repairs={filteredRepairs}
          onViewDetails={handleViewDetails}
          onEdit={handleEditRepair}
          onDelete={handleDeleteRepair}
          canEdit={canEditRepairs}
        />
      ) : (
        <RepairsList
          repairs={filteredRepairs}
          onViewDetails={handleViewDetails}
          onEditRepair={handleEditRepair}
          onDeleteRepair={handleDeleteRepair}
          deletingId={deletingId}
          isLoading={isLoading}
        />
      )}

      {/* Paginación */}
      {!isLoading && filteredRepairs.length > 0 && repairsData && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={repairsData.totalPages}
          onPageChange={setCurrentPage}
          hasNextPage={currentPage < repairsData.totalPages}
          hasPreviousPage={currentPage > 1}
          startIndex={(currentPage - 1) * 12 + 1}
          endIndex={Math.min(currentPage * 12, repairsData.count)}
          totalItems={repairsData.count}
        />
      )}

      {/* Modal de Detalles */}
      <RepairDetailsModal
        repair={selectedRepair}
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
        fromTicket={fromTicket}
        ticketId={ticketId}
        onBackToTicket={handleBackToTicket}
      />

      {/* Modal de Edición */}
      <EditRepairModal
        repairData={editingRepair}
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        onSuccess={handleEditSuccess}
      />
      
      {/* Navigation controls for multiple repairs */}
      {isDetailsModalOpen && allRepairs.length > 1 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-2 bg-background border rounded-lg p-2 shadow-lg">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreviousRepair}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Badge variant="secondary">
            {currentIndex + 1} / {allRepairs.length}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextRepair}
            disabled={currentIndex === allRepairs.length - 1}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
        title="¿Eliminar reparación?"
        description="Esta acción eliminará esta reparación. El electrodoméstico asociado volverá a su estado inicial (sin fallas registradas)."
        itemName={repairToDelete ? `Reparación #${repairToDelete.detalle_id}` : undefined}
        isLoading={deleteReparacionMutation.isPending}
      />
    </div>
  );
};

export default Repairs;
