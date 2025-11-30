
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ClientCard } from './ClientCard';
import EditClientModal from './EditClientModal';
import { PaginationControls } from '@/components/common/PaginationControls';
import { usePagination } from '@/hooks/usePagination';
import { User } from 'lucide-react';
import { Cliente } from '@/types/database';
import { useI18n } from '@/contexts/I18nContext';

interface ClientListProps {
  clientes: Cliente[];
  isLoading?: boolean;
  searchTerm?: string;
  onViewClient?: (client: Cliente) => void;
  onDeleteClient?: (clientId: number) => void;
  deletingId?: number;
  isCompact?: boolean;
}

export function ClientList({ clientes, isLoading = false, searchTerm = '', onViewClient, onDeleteClient, deletingId, isCompact = false }: ClientListProps) {
  const [editingClient, setEditingClient] = React.useState<Cliente | null>(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const { t } = useI18n();
  const pagination = usePagination({ data: clientes, itemsPerPage: 12 });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t.clients.clientList}</CardTitle>
          <CardDescription>{t.common.loading}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Mobile Loading Skeleton */}
            <div className="md:hidden space-y-3">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="animate-pulse space-y-3">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                      <div className="h-3 bg-muted rounded w-2/3"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Desktop Loading Skeleton */}
            <div className="hidden md:block">
              <div className="animate-pulse">
                <div className="h-10 bg-muted rounded mb-4"></div>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-16 bg-muted rounded mb-2"></div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (clientes.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t.clients.clientList}</CardTitle>
          <CardDescription>
            {searchTerm 
              ? `${t.clients.noClientsFound} "${searchTerm}"`
              : t.clients.noClientsFound
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              {searchTerm 
                ? t.clients.searchByName
                : t.clients.addClient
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
        <CardTitle className="text-base md:text-lg">{t.clients.clientList}</CardTitle>
        <CardDescription className="text-sm">
          {clientes.length} {t.clients.clientsFound}
          {searchTerm && ` ${t.common.search}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        {/* Card Grid View for All Screens */}
        <div className={isCompact ? "space-y-2 mb-4" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-4"}>
          {pagination.currentData.map((cliente) => (
            <ClientCard 
              key={cliente.cliente_id} 
              cliente={cliente}
              onView={() => onViewClient?.(cliente)}
              onEdit={() => {
                setEditingClient(cliente);
                setIsEditOpen(true);
              }}
              onDelete={() => onDeleteClient?.(cliente.cliente_id)}
              isDeleting={deletingId === cliente.cliente_id}
              isCompact={isCompact}
            />
          ))}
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
      <EditClientModal 
        open={isEditOpen} 
        onOpenChange={(open) => { setIsEditOpen(open); if (!open) setEditingClient(null); }} 
        client={editingClient}
      />
    </Card>
  );
}
