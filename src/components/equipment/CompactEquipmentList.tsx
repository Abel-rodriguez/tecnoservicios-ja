import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Edit, Trash2, MapPin } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';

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
}

interface CompactEquipmentListProps {
  equipment: Equipment[];
  onEdit: (equipment: Equipment) => void;
  onDelete: (id: number) => void;
  onView?: (equipment: Equipment) => void;
  deletingId?: number;
}

export function CompactEquipmentList({
  equipment,
  onEdit,
  onDelete,
  onView,
  deletingId
}: CompactEquipmentListProps) {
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
      {equipment.map((equip, index) => (
        <div
          key={equip.elec_id}
          className={cn(
            deletingIds.has(equip.elec_id) ? "list-item-exit" : "list-item-fade",
            "flex items-center justify-between p-3 bg-card border border-border rounded-lg",
            "hover:bg-accent/50 transition-all duration-200"
          )}
          style={{ animationDelay: deletingIds.has(equip.elec_id) ? '0s' : `${index * 0.05}s` }}
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-card-foreground truncate">
                {equip.elec_nombre_obj}
              </h3>
              {equip.modelo && (
                <Badge variant="outline" className="text-xs">
                  {equip.modelo}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
              <span className="font-semibold text-card-foreground truncate">
                {equip.cliente?.cli_nombre || 'Sin cliente'}
              </span>
              {equip.elec_ubicacion && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate max-w-[150px]">{equip.elec_ubicacion}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 ml-2">
            {onView && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onView(equip)}
                className="h-8 w-8 p-0"
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(equip)}
              className="h-8 w-8 p-0"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDelete(equip.elec_id)}
              disabled={deletingIds.has(equip.elec_id) || deletingId === equip.elec_id}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
