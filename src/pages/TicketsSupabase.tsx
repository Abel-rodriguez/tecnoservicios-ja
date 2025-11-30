
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, RefreshCw, Monitor } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { TicketFormSupabase } from '@/components/tickets/TicketFormSupabase';
import { TicketDetailsModal } from '@/components/tickets/TicketDetailsModal';
import { PaginationControls } from '@/components/common/PaginationControls';
import { TicketStats } from '@/components/tickets/TicketStats';
import { EnhancedTicketCard } from '@/components/tickets/EnhancedTicketCard';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  useDeleteTicketSupabase 
} from '@/hooks/useTicketsSupabase';
import { usePaginatedTickets, useTicketsStats } from '@/hooks/usePaginatedTickets';
import { TicketFilters } from '@/components/tickets/TicketFilters';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useI18n } from '@/contexts/I18nContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { useViewMode } from '@/hooks/useViewMode';
import { ViewModeToggle } from '@/components/common/ViewModeToggle';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';
import { CompactTicketList } from '@/components/tickets/CompactTicketList';

const TicketsSupabase = () => {
  const { toast } = useToast();
  const { t } = useI18n();
  const isMobile = useIsMobile();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('fecha_desc');
  const [ticketIdFilter, setTicketIdFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { isCompact, toggleViewMode } = useViewMode('tickets-view-mode');
  
  // Use compact view based on user preference only
  const shouldUseCompact = isCompact;

  const {
    data: ticketsData,
    isLoading,
    refetch
  } = usePaginatedTickets(searchTerm, sortBy, ticketIdFilter, currentPage);
  
  const { data: stats } = useTicketsStats();
  const deleteTicketMutation = useDeleteTicketSupabase();
  
  const tickets = React.useMemo(() => {
    if (!ticketsData?.data) return [];
    return ticketsData.data;
  }, [ticketsData]);

  // Handle opening ticket details from navigation
  useEffect(() => {
    if (location.state?.openTicketDetails && location.state?.ticketId) {
      const ticket = tickets.find((t: any) => t.tic_id === location.state.ticketId);
      if (ticket) {
        setSelectedTicket(ticket);
        setSelectedTicketId(ticket.tic_id);
        setShowDetailsModal(true);
      }
      window.history.replaceState({}, document.title);
    }
  }, [location.state, tickets]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSortBy('fecha_desc');
    setTicketIdFilter('');
    setCurrentPage(1);
  };

  const handleDeleteTicket = (ticketId: number) => {
    const ticket = tickets.find(t => t.tic_id === ticketId);
    if (ticket) {
      setTicketToDelete(ticket);
      setShowDeleteDialog(true);
    }
  };

  const confirmDelete = () => {
    if (ticketToDelete) {
      deleteTicketMutation.mutate(ticketToDelete.tic_id);
      setShowDeleteDialog(false);
      setTicketToDelete(null);
    }
  };

  const handleViewDetails = (ticket: any) => {
    setSelectedTicket(ticket);
    setSelectedTicketId(ticket.tic_id);
    setShowDetailsModal(true);
  };

  const handleFormSuccess = () => {
    setShowTicketForm(false);
    setCurrentPage(1);
    refetch();
    toast({
      title: t.common.success,
      description: t.messages.success.created,
    });
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{t.tickets.title}</h1>
            <p className="text-muted-foreground">
              {t.tickets.ticketHistory}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            {!isMobile && <ViewModeToggle isCompact={isCompact} onToggle={toggleViewMode} />}
            <Button 
              onClick={() => refetch()} 
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              disabled={isLoading}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              {t.common.refresh}
            </Button>
            <Button 
              onClick={() => setShowTicketForm(true)} 
              className="w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              {t.tickets.newTicket}
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <TicketStats
        totalTickets={stats?.totalTickets ?? 0}
        pendingTickets={stats?.pendingTickets ?? 0}
        completedTickets={stats?.completedTickets ?? 0}
        delayedTickets={stats?.delayedTickets ?? 0}
        isLoading={isLoading}
      />

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2 text-card-foreground">
            <Monitor className="w-5 h-5" />
            {t.common.filters}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <TicketFilters
            searchTerm={searchTerm}
            onSearchChange={(value) => {
              setSearchTerm(value);
              setCurrentPage(1);
            }}
            sortBy={sortBy}
            onSortChange={(value) => {
              setSortBy(value);
              setCurrentPage(1);
            }}
            onClearFilters={handleClearFilters}
            ticketIdFilter={ticketIdFilter}
            onTicketIdFilterChange={(value) => {
              setTicketIdFilter(value);
              setCurrentPage(1);
            }}
          />
          {(searchTerm || ticketIdFilter) && ticketsData && (
            <div className="mt-4 text-sm text-muted-foreground">
              Mostrando {ticketsData.count} resultados {searchTerm && `para "${searchTerm}"`} {ticketIdFilter && `para ticket #${ticketIdFilter}`}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Main Content */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl text-card-foreground flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            {t.tickets.title} ({ticketsData?.count || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="bg-card border-border">
                  <CardHeader>
                    <Skeleton className="h-6 w-32" />
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <div className="flex gap-2 pt-2">
                      <Skeleton className="h-8 flex-1" />
                      <Skeleton className="h-8 w-16" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : tickets.length === 0 ? (
            <div className="text-center py-12">
              <Monitor className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">{t.tickets.noTicketsFound || 'No se encontraron tickets'}</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || ticketIdFilter
                  ? 'Intenta ajustar los filtros de búsqueda'
                  : 'Comienza creando un nuevo ticket'}
              </p>
              {(searchTerm || ticketIdFilter) && (
                <Button onClick={handleClearFilters} variant="outline">
                  {t.filters.clearFilters}
                </Button>
              )}
            </div>
          ) : (
            <>
              {shouldUseCompact ? (
                <CompactTicketList
                  tickets={tickets}
                  onViewDetails={handleViewDetails}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tickets.map((ticket) => (
                    <EnhancedTicketCard
                      key={ticket.tic_id}
                      ticket={ticket}
                      onViewDetails={handleViewDetails}
                      onDeleteTicket={handleDeleteTicket}
                      isCompact={false}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {ticketsData && ticketsData.totalPages > 1 && (
        <div className="mt-6">
          <PaginationControls
            currentPage={currentPage}
            totalPages={ticketsData.totalPages}
            onPageChange={setCurrentPage}
            hasNextPage={currentPage < ticketsData.totalPages}
            hasPreviousPage={currentPage > 1}
            startIndex={(currentPage - 1) * 12 + 1}
            endIndex={Math.min(currentPage * 12, ticketsData.count)}
            totalItems={ticketsData.count}
          />
        </div>
      )}

      {/* Ticket Form Modal */}
      <Dialog open={showTicketForm} onOpenChange={setShowTicketForm}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">{t.tickets.newTicket}</DialogTitle>
          </DialogHeader>
          <TicketFormSupabase onSuccess={handleFormSuccess} />
        </DialogContent>
      </Dialog>

      {/* Details Modal */}
      {selectedTicket && (
        <TicketDetailsModal
          ticket={selectedTicket}
          open={showDetailsModal}
          onOpenChange={(open) => {
            setShowDetailsModal(open);
            if (!open) {
              setSelectedTicketId(null);
              setSelectedTicket(null);
            }
          }}
          isLoading={false}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={confirmDelete}
        title="¿Eliminar ticket?"
        description="Esta acción eliminará PERMANENTEMENTE este ticket y TODOS los electrodomésticos asociados (con sus reparaciones y entregas). El cliente NO será eliminado."
        itemName={ticketToDelete ? `Ticket #${ticketToDelete.tic_id}` : undefined}
        isLoading={deleteTicketMutation.isPending}
      />
    </div>
  );
};

export default TicketsSupabase;
