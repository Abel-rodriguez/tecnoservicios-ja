
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User, Phone, CreditCard, Calendar, Eye, Pencil, Trash2 } from 'lucide-react';
import { Cliente } from '@/types/database';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';

interface ClientCardProps {
  cliente: Cliente;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isDeleting?: boolean;
  isCompact?: boolean;
}

export function ClientCard({ cliente, onView, onEdit, onDelete, isDeleting = false, isCompact = false }: ClientCardProps) {
  const { t } = useI18n();
  const { canEditClients, canDeleteData } = useOptimizedPermissions();
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCreadorName = () => {
    return cliente.creado_por || t.common.unknown || 'Desconocido';
  };

  if (isCompact) {
    return (
      <Card className="h-full group relative overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-200 bg-gradient-to-br from-card via-card to-primary/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <User className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm truncate">{cliente.cli_nombre}</h3>
                  <Badge variant="secondary" className="text-xs font-medium bg-primary/10 text-primary border-primary/20">
                    {cliente.cliente_id}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="truncate">{cliente.cli_telefono}</span>
                  <span>•</span>
                  <span>{cliente.cli_cedula}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              {onView && (
                <Button variant="ghost" size="sm" onClick={onView} className="h-8 w-8 p-0 hover:bg-primary/10">
                  <Eye className="h-4 w-4" />
                </Button>
              )}
              {onEdit && canEditClients && (
                <Button variant="ghost" size="sm" onClick={onEdit} className="h-8 w-8 p-0 hover:bg-secondary/10">
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
              {onDelete && canDeleteData && (
                <Button variant="ghost" size="sm" onClick={onDelete} disabled={isDeleting} className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full group relative overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card via-card to-primary/5">
      <CardContent className="p-5 space-y-4">
        {/* Header with ID and Delete Button */}
        <div className="flex justify-between items-start">
          <Badge variant="secondary" className="text-xs font-medium bg-primary/10 text-primary border-primary/20">
            {t.table.id}: {cliente.cliente_id}
          </Badge>
          {onDelete && canDeleteData && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onDelete}
              disabled={isDeleting}
              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 -mt-1 -mr-1"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Client Name */}
        <div className="space-y-1">
          <h3 className="font-semibold text-base leading-tight line-clamp-2">
            {cliente.cli_nombre}
          </h3>
        </div>

        {/* Client Details */}
        <div className="space-y-3">
          <div className="flex items-start space-x-2 text-sm">
            <CreditCard className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs">{t.clients.cedula}</p>
              <p className="font-medium break-all">{cliente.cli_cedula}</p>
            </div>
          </div>

          <div className="flex items-start space-x-2 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs">{t.clients.telefono}</p>
              <p className="font-medium break-all">{cliente.cli_telefono}</p>
              {cliente.cli_telefono2 && (
                <p className="text-xs text-muted-foreground break-all">
                  {t.clients.telefono2}: {cliente.cli_telefono2}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start space-x-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs">{t.clients.registerDate}</p>
              <p className="font-medium text-xs">
                {formatDate(cliente.cli_fecha_registro)}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs">{t.common.createdBy || 'Creado por'}</p>
              <p className="font-medium text-xs">
                {getCreadorName()}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          {onView && (
            <Button
              variant="outline"
              size="sm"
              onClick={onView}
              className="flex-1 hover:bg-primary hover:text-primary-foreground border-primary/30 hover:border-primary transition-all duration-200"
            >
              <Eye className="h-4 w-4 mr-1" />
              {t.common.view || 'Ver'}
            </Button>
          )}
          {onEdit && canEditClients && (
            <Button
              variant="outline"
              size="sm"
              onClick={onEdit}
              className="flex-1 hover:bg-secondary hover:text-secondary-foreground border-secondary/30 hover:border-secondary transition-all duration-200"
            >
              <Pencil className="h-4 w-4 mr-1" />
              {t.common.edit || 'Editar'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
