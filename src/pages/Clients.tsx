
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ClientStats } from '@/components/clients/ClientStats';
import { ClientFilters } from '@/components/clients/ClientFilters';
import { ClientList } from '@/components/clients/ClientList';
import { ClientDetailsModal } from '@/components/clients/ClientDetailsModal';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { usePaginatedClientes, useClientesStats } from '@/hooks/usePaginatedClientes';
import { useDeleteCliente } from '@/hooks/useSimplifiedApi';
import { PaginationControls } from '@/components/common/PaginationControls';
import { Cliente } from '@/types/database';
import { useI18n } from '@/contexts/I18nContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { useViewMode } from '@/hooks/useViewMode';
import { ViewModeToggle } from '@/components/common/ViewModeToggle';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';
import { CompactClientList } from '@/components/clients/CompactClientList';
import { useIsMobile } from '@/hooks/use-mobile';

const Clients = () => {
  const { toast } = useToast();
  const { t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<string>('nombre');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedClient, setSelectedClient] = useState<Cliente | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [fromTicket, setFromTicket] = useState(false);
  const [ticketId, setTicketId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | undefined>();
  const [clientToDelete, setClientToDelete] = useState<Cliente | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const deleteClienteMutation = useDeleteCliente();
  const { isCompact, toggleViewMode } = useViewMode('clients-view-mode');
  const permissions = useOptimizedPermissions();
  
  // Use compact view automatically on mobile
  const shouldUseCompact = isMobile || isCompact;
  
  // Use paginated hook
  const {
    data: clientesData,
    isLoading,
    error,
    refetch
  } = usePaginatedClientes(searchTerm, sortBy, currentPage);
  
  // Get stats separately
  const { data: stats } = useClientesStats();
  
  // Extract clientes from data
  const clientes: Cliente[] = useMemo(() => {
    if (!clientesData?.data) return [];
    return clientesData.data.map(cliente => ({
      cliente_id: cliente.cliente_id,
      cli_nombre: cliente.cli_nombre,
      cli_cedula: cliente.cli_cedula,
      cli_telefono: cliente.cli_telefono,
      cli_telefono2: cliente.cli_telefono2 || undefined,
      cli_fecha_registro: cliente.cli_fecha_registro || new Date().toISOString(),
      creado_por: cliente.creado_por || undefined
    }));
  }, [clientesData]);

  // Sort clients (filtering and most sorting done server-side)
  const processedClientes = useMemo(() => {
    return clientes;
  }, [clientes]);

  // Handle navigation from tickets with client details
  useEffect(() => {
    if (location.state?.openClientDetails && location.state?.clientId) {
      const client = clientes.find((c: Cliente) => c.cliente_id === location.state.clientId);
      if (client) {
        setSelectedClient(client);
        setIsDetailsModalOpen(true);
        setFromTicket(location.state.fromTicket || false);
        setTicketId(location.state.ticketId || null);
      }
      // Clear the state
      window.history.replaceState({}, document.title);
    }
  }, [location.state, clientes]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSortBy('nombre');
  };

  const handleViewClient = (client: Cliente) => {
    setSelectedClient(client);
    setIsDetailsModalOpen(true);
  };

  const handleDeleteClient = (clienteId: number) => {
    const client = clientes.find(c => c.cliente_id === clienteId);
    if (client) {
      setClientToDelete(client);
      setShowDeleteDialog(true);
    }
  };

  const confirmDelete = async () => {
    if (!clientToDelete) return;
    
    try {
      setDeletingId(clientToDelete.cliente_id);
      await deleteClienteMutation.mutateAsync(clientToDelete.cliente_id);
      setShowDeleteDialog(false);
      setClientToDelete(null);
    } catch (error) {
      console.error("Error al eliminar cliente:", error);
    } finally {
      setDeletingId(undefined);
    }
  };

  const handleCloseDetailsModal = () => {
    setSelectedClient(null);
    setIsDetailsModalOpen(false);
    if (fromTicket) {
      setFromTicket(false);
      setTicketId(null);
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

  if (error) {
    console.error('Error loading clients:', error);
  }

  return (
    <div className="space-y-4 md:space-y-6">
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

      <OfflineDataBanner module="Clientes" />
      
      {/* Header */}
      <div className="flex flex-col space-y-3 md:space-y-0 md:flex-row md:justify-between md:items-start">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-bold">
            {t.clients.title}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            {t.clients.clientDetails}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          {!isMobile && <ViewModeToggle isCompact={isCompact} onToggle={toggleViewMode} />}
          <Button
            onClick={() => refetch()}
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
      <ClientStats
        totalClients={stats?.totalClients || 0}
        newClientsThisMonth={stats?.newClientsThisMonth || 0}
        activeClients={stats?.activeClients || 0}
        isLoading={isLoading}
      />
      </div>

      {/* Filters */}
      <ClientFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onClearFilters={handleClearFilters}
      />

      {/* Client List */}
      {shouldUseCompact ? (
        <CompactClientList
          clientes={processedClientes}
          onView={handleViewClient}
          onEdit={(client) => {
            setSelectedClient(client);
            setIsDetailsModalOpen(true);
          }}
          onDelete={handleDeleteClient}
          canEdit={permissions.canEditClients}
        />
      ) : (
        <ClientList
          clientes={processedClientes}
          onViewClient={handleViewClient}
          onDeleteClient={handleDeleteClient}
          isLoading={isLoading}
          searchTerm={searchTerm}
          deletingId={deletingId}
        />
      )}
      
      {!isLoading && processedClientes.length > 0 && clientesData && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={clientesData.totalPages}
          onPageChange={setCurrentPage}
          hasNextPage={currentPage < clientesData.totalPages}
          hasPreviousPage={currentPage > 1}
          startIndex={(currentPage - 1) * 12 + 1}
          endIndex={Math.min(currentPage * 12, clientesData.count)}
          totalItems={clientesData.count}
        />
      )}

      {/* Client Details Modal */}
      <ClientDetailsModal
        client={selectedClient}
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
        fromTicket={fromTicket}
        ticketId={ticketId}
        onBackToTicket={handleBackToTicket}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
        title={t.clients.confirmDelete || "¿Eliminar cliente?"}
        description={t.clients.confirmDeleteDescription || "Esta acción ELIMINARÁ PERMANENTEMENTE el cliente y TODOS sus datos asociados: tickets, electrodomésticos, reparaciones, entregas y abonos. Esta acción NO se puede deshacer."}
        itemName={clientToDelete?.cli_nombre}
        isLoading={deleteClienteMutation.isPending}
      />
    </div>
  );
};

export default Clients;
