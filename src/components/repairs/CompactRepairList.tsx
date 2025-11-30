import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Edit, Trash2, Calendar, User } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface CompactRepairListProps {
  repairs: any[];
  onViewDetails: (rep: any) => void;
  onEdit: (rep: any) => void;
  onDelete: (id: number) => void;
  canEdit: boolean;
}

export function CompactRepairList({
  repairs,
  onViewDetails,
  onEdit,
  onDelete,
  canEdit
}: CompactRepairListProps) {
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
      {repairs.map((rep) => (
        <div
          key={rep.detalle_id}
          className={cn(
            deletingIds.has(rep.detalle_id) ? "list-item-exit" : "group",
            "flex items-center justify-between p-3 bg-card border border-border rounded-lg",
            "hover:bg-accent/50 transition-all duration-200"
          )}
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-card-foreground">
                Reparación #{rep.detalle_id}
              </h3>
              {rep.tipo_reparacion && (
                <Badge variant="secondary" className="text-xs">
                  {rep.tipo_reparacion.tipo_nombre}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span className="truncate max-w-[150px]">
                  {rep.ticket?.cliente?.cli_nombre || 'Sin cliente'}
                </span>
              </div>
              {rep.fecha_reparacion && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{format(new Date(rep.fecha_reparacion), 'dd/MM/yyyy', { locale: es })}</span>
                  </div>
                </>
              )}
              {rep.costo_reparacion && (
                <>
                  <span>•</span>
                  <span className="font-medium text-primary">
                    ${rep.costo_reparacion.toLocaleString()}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewDetails(rep)}
              className="h-8 w-8 p-0 hover:bg-primary/10"
            >
              <Eye className="h-4 w-4" />
            </Button>
            {canEdit && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(rep)}
                  className="h-8 w-8 p-0 hover:bg-secondary/10"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(rep.detalle_id)}
                  disabled={deletingIds.has(rep.detalle_id)}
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
