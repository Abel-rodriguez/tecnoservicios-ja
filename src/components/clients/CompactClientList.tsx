import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Edit, Trash2, User, Phone, Calendar, CreditCard } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface CompactClientListProps {
  clientes: any[];
  onView: (cliente: any) => void;
  onEdit: (cliente: any) => void;
  onDelete: (id: number) => void;
  canEdit: boolean;
}

export function CompactClientList({
  clientes,
  onView,
  onEdit,
  onDelete,
  canEdit
}: CompactClientListProps) {
  const { t } = useI18n();
  const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());

  const handleDelete = (id: number) => {
    setDeletingIds(prev => new Set(prev).add(id));
    setTimeout(() => {
      onDelete(id);
    }, 300);
  };

  return (
    <div className="space-y-2">
      {clientes.map((cliente, index) => (
        <div
          key={cliente.cliente_id}
          className={cn(
            deletingIds.has(cliente.cliente_id) ? "list-item-exit" : "list-item-fade",
            "group flex items-center justify-between p-3 bg-card border rounded-lg",
            "hover:bg-accent/50 transition-all duration-200"
          )}
          style={{ animationDelay: deletingIds.has(cliente.cliente_id) ? '0s' : `${index * 0.05}s` }}
        >
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2 overflow-hidden">
              <h3 className="font-semibold text-card-foreground truncate">
                {cliente.cli_nombre}
              </h3>
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap overflow-hidden">
              <div className="flex items-center gap-1 shrink-0">
                <CreditCard className="w-3 h-3 shrink-0" />
                <span className="truncate">{cliente.cli_cedula}</span>
              </div>
              <span className="shrink-0">•</span>
              <div className="flex items-center gap-1 shrink-0 min-w-0">
                <Phone className="w-3 h-3 shrink-0" />
                <span className="truncate">{cliente.cli_telefono}</span>
              </div>
              {cliente.cli_fecha_registro && (
                <>
                  <span className="shrink-0">•</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span className="whitespace-nowrap">{format(new Date(cliente.cli_fecha_registro), 'dd/MM/yyyy', { locale: es })}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shrink-0 ml-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onView(cliente);
              }}
              className="h-8 w-8 p-0 hover:bg-primary/10"
            >
              <Eye className="h-4 w-4" />
            </Button>
            {canEdit && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(cliente);
                  }}
                  className="h-8 w-8 p-0 hover:bg-secondary/10"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(cliente.cliente_id);
                  }}
                  disabled={deletingIds.has(cliente.cliente_id)}
                  className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
