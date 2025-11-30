
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, RefreshCw, Package, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { NewDeliveryForm } from '@/components/deliveries/NewDeliveryForm';
import { DeliveryDetailsModal } from '@/components/deliveries/DeliveryDetailsModal';
import { IndividualDeliveryList } from '@/components/deliveries/IndividualDeliveryList';
import { DeliveryList } from '@/components/deliveries/DeliveryList';
import { MobileDeliveriesList } from '@/components/mobile/MobileDeliveriesList';
import { DeliveryFilters } from '@/components/deliveries/DeliveryFilters';
import { ViewModeToggle } from '@/components/common/ViewModeToggle';
import { CompactDeliveryList } from '@/components/deliveries/CompactDeliveryList';
import { useI18n } from '@/contexts/I18nContext';
import { usePaginatedEntregas, useEntregasStats } from '@/hooks/usePaginatedEntregas';
import { useEntregasConEstadoPago } from '@/hooks/useEntregaPaymentStatus';
import { useDeleteEntrega } from '@/hooks/useSimplifiedApi';
import { useViewMode } from '@/hooks/useViewMode';
import { PaginationControls } from '@/components/common/PaginationControls';
import { usePagination } from '@/hooks/usePagination';
import { useIsMobile } from '@/hooks/use-mobile';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';
import { ConfirmDeleteDialog } from '@/components/common/ConfirmDeleteDialog';
import { OfflineDataBanner } from '@/components/common/OfflineDataBanner';

const Deliveries = () => {
  const { t } = useI18n();
  const { canEditDeliveries } = useOptimizedPermissions();
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const [showDeliveryForm, setShowDeliveryForm] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [fromTicket, setFromTicket] = useState(false);
  const [ticketId, setTicketId] = useState<number | null>(null);
  const [allDeliveries, setAllDeliveries] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('fecha_desc');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState<number | undefined>();
  const [deliveryToDelete, setDeliveryToDelete] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { isCompact, toggleViewMode } = useViewMode('deliveriesViewMode');
  const deleteEntregaMutation = useDeleteEntrega();
  
  // Use compact view based on user preference only
  const shouldUseCompact = isCompact;

  const {
    data: entregasData,
    isLoading,
    isError,
    error,
    refetch
  } = usePaginatedEntregas(searchTerm, sortBy, currentPage);
  
  const { data: stats } = useEntregasStats();
  const { data: entregasConEstadoPago = [] } = useEntregasConEstadoPago();
  
  // Extract entregas from data
  const entregas = React.useMemo(() => {
    if (!entregasData?.data) return [];
    return entregasData.data;
  }, [entregasData]);

  // Filtrar y ordenar entregas - ahora la mayoría viene del servidor
  const filteredEntregas = React.useMemo(() => {
    let filtered = [...entregas];
    
    // Aplicar filtro de pago si hay entregas con estado de pago (esto requiere cálculo de abonos)
    if (paymentFilter !== 'all' && entregasConEstadoPago.length > 0) {
      filtered = filtered.filter((entrega: any) => {
        const estadoPago = entregasConEstadoPago.find(
          (e: any) => e.entrega_id === entrega.entrega_id
        )?.paymentStatus;
        
        if (!estadoPago) return true;
        
        if (paymentFilter === 'partial') {
          return !estadoPago.estaPagadoCompleto && estadoPago.totalPagado > 0;
        } else if (paymentFilter === 'full') {
          return estadoPago.estaPagadoCompleto;
        }
        return true;
      });
    }
    
    return filtered;
  }, [entregas, paymentFilter, entregasConEstadoPago]);

  // Removed local pagination since we're using server-side pagination from usePaginatedEntregas

  // Handle navigation from tickets with delivery details
  useEffect(() => {
    if (location.state?.openDeliveryDetails) {
      if (location.state.deliveryId) {
        const delivery = entregas.find((e: any) => e.entrega_id === location.state.deliveryId);
        if (delivery) {
          setSelectedDelivery(delivery);
          setShowDetailsModal(true);
          setFromTicket(location.state.fromTicket || false);
          setTicketId(location.state.ticketId || null);
          
          if (location.state.allDeliveries && location.state.allDeliveries.length > 0) {
            const deliveryList = location.state.allDeliveries.map((d: any) => 
              entregas.find((e: any) => e.entrega_id === d.entrega_id) || d
            ).filter(Boolean);
            setAllDeliveries(deliveryList);
            const index = deliveryList.findIndex((d: any) => d.entrega_id === location.state.deliveryId);
            setCurrentIndex(index >= 0 ? index : 0);
          }
        }
      }
      // Clear the state
      window.history.replaceState({}, document.title);
    }
  }, [location.state, entregas]);

  useEffect(() => {
    console.log('📦 Deliveries component state:', {
      entregas: entregas.length,
      isLoading,
      isError,
      error: error?.message
    });
  }, [entregas, isLoading, isError, error]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSortBy('fecha_desc');
    setPaymentFilter('all');
  };

  const handleViewDetails = (entrega: any) => {
    setSelectedDelivery(entrega);
    setShowDetailsModal(true);
  };

  const handleDeleteDelivery = async (entrega: any) => {
    setDeliveryToDelete(entrega);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!deliveryToDelete) return;
    
    try {
      setDeletingId(deliveryToDelete.entrega_id);
      await deleteEntregaMutation.mutateAsync(deliveryToDelete.entrega_id);
      setShowDeleteDialog(false);
      setDeliveryToDelete(null);
    } catch (error) {
      console.error("Error al eliminar entrega:", error);
    } finally {
      setDeletingId(undefined);
    }
  };

  const handleFormSuccess = () => {
    setShowDeliveryForm(false);
    refetch();
  };

  const handleBackToTicket = () => {
    navigate('/tickets', {
      state: {
        openTicketDetails: true,
        ticketId: ticketId
      }
    });
  };

  const handlePreviousDelivery = () => {
    if (currentIndex > 0 && allDeliveries.length > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedDelivery(allDeliveries[newIndex]);
    }
  };

  const handleNextDelivery = () => {
    if (currentIndex < allDeliveries.length - 1 && allDeliveries.length > 0) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedDelivery(allDeliveries[newIndex]);
    }
  };

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{t.deliveries.title}</h1>
            <p className="text-muted-foreground">
              {t.deliveries.deliveryManagement}
            </p>
          </div>
          <Button onClick={() => refetch()} variant="outline" className="w-full sm:w-auto">
            <RefreshCw className="w-4 h-4 mr-2" />
            {t.common.retry}
          </Button>
        </div>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="text-center py-8 text-destructive">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="font-medium">{t.deliveries.errorLoadingDeliveries}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {error?.message || t.messages.error.networkError}
              </p>
              <Button onClick={() => refetch()} className="mt-4" variant="outline">
                <RefreshCw className="w-4 h-4 mr-2" />
                {t.common.retry}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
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

      <OfflineDataBanner module="Entregas" />
      
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{t.deliveries.title}</h1>
            <p className="text-muted-foreground">
              {t.deliveries.deliveryManagement}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button 
              onClick={() => refetch()} 
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {t.common.refresh}
            </Button>
            {canEditDeliveries && (
              <Dialog open={showDeliveryForm} onOpenChange={setShowDeliveryForm}>
                <DialogTrigger asChild>
                  <Button className="w-full sm:w-auto">
                    <Plus className="w-4 h-4 mr-2" />
                    {t.deliveries.newDelivery}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{t.deliveries.registerNewDelivery}</DialogTitle>
                  </DialogHeader>
                  <NewDeliveryForm onSuccess={handleFormSuccess} />
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </div>

      {/* Stats - Hidden on mobile */}
      {!isMobile && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t.deliveries.totalDeliveries}</p>
                  <p className="text-2xl font-bold">{stats?.totalDeliveries || entregas.length}</p>
                </div>
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t.deliveries.totalCollected}</p>
                  <p className="text-2xl font-bold">
                    ${entregas.reduce((sum, e) => sum + parseFloat(String(e.monto_pagado) || '0'), 0).toFixed(2)}
                  </p>
                </div>
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t.deliveries.deliveriesToday}</p>
                  <p className="text-2xl font-bold">
                    {stats?.todayDeliveries || entregas.filter(e => 
                      new Date(e.fecha_entrega).toDateString() === new Date().toDateString()
                    ).length}
                  </p>
                </div>
                <RefreshCw className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl text-card-foreground flex items-center gap-2">
            <Package className="w-5 h-5" />
            {t.deliveries.deliveryList} ({filteredEntregas.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filtros */}
          <div className="flex items-center justify-between mb-4">
            {!isMobile && <ViewModeToggle isCompact={isCompact} onToggle={toggleViewMode} />}
          </div>
          
          <DeliveryFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
            paymentFilter={paymentFilter}
            onPaymentFilterChange={setPaymentFilter}
            onClearFilters={handleClearFilters}
          />
          
          {searchTerm && (
            <div className="mb-4 text-sm text-muted-foreground">
              Mostrando {filteredEntregas.length} resultados para "{searchTerm}"
            </div>
          )}
          
          {/* Mobile View */}
          {isMobile ? (
            <MobileDeliveriesList
              deliveries={filteredEntregas}
              onViewDelivery={handleViewDetails}
              isLoading={isLoading}
            />
          ) : (
            /* Desktop View */
            shouldUseCompact ? (
              <CompactDeliveryList
                entregas={filteredEntregas}
                onViewDetails={handleViewDetails}
              />
            ) : (
              <IndividualDeliveryList
                entregas={filteredEntregas}
                onViewDetails={handleViewDetails}
                isLoading={isLoading}
                isCompact={false}
              />
            )
          )}
          
          
          {!isLoading && filteredEntregas.length > 0 && entregasData && entregasData.totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={entregasData.totalPages}
              onPageChange={setCurrentPage}
              hasNextPage={currentPage < entregasData.totalPages}
              hasPreviousPage={currentPage > 1}
              startIndex={(currentPage - 1) * 12 + 1}
              endIndex={Math.min(currentPage * 12, entregasData.count)}
              totalItems={entregasData.count}
            />
          )}
        </CardContent>
      </Card>

      {/* Details Modal */}
      {selectedDelivery && (
        <DeliveryDetailsModal
          entrega={selectedDelivery}
          open={showDetailsModal}
          onOpenChange={(open) => {
            setShowDetailsModal(open);
            if (!open) {
              setSelectedDelivery(null);
              if (fromTicket) {
                setFromTicket(false);
                setAllDeliveries([]);
              }
            }
          }}
          fromTicket={fromTicket}
          ticketId={ticketId}
          onBackToTicket={handleBackToTicket}
        />
      )}
      
      {/* Navigation controls for multiple deliveries */}
      {showDetailsModal && allDeliveries.length > 1 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-2 bg-background border rounded-lg p-2 shadow-lg">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreviousDelivery}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Badge variant="secondary">
            {currentIndex + 1} / {allDeliveries.length}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextDelivery}
            disabled={currentIndex === allDeliveries.length - 1}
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
        title="¿Eliminar entrega?"
        description="Esta acción eliminará esta entrega y todos los abonos asociados. El electrodoméstico volverá a su estado inicial (como si nunca fue entregado)."
        itemName={deliveryToDelete ? `Entrega #${deliveryToDelete.entrega_id}` : undefined}
        isLoading={deleteEntregaMutation.isPending}
      />
    </div>
  );
};

export default Deliveries;
