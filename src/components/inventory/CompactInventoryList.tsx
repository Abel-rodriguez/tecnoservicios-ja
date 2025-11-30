import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Edit, Trash2, Package, AlertTriangle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { cn } from '@/lib/utils';

interface CompactInventoryListProps {
  products: any[];
  onView: (product: any) => void;
  onEdit: (product: any) => void;
  onDelete: (id: number) => void;
  canEdit: boolean;
}

export function CompactInventoryList({
  products,
  onView,
  onEdit,
  onDelete,
  canEdit
}: CompactInventoryListProps) {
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
      {products.map((producto) => {
        const isLowStock = producto.stock_actual <= producto.stock_minimo;
        const isDeleting = deletingIds.has(producto.producto_id);
        
        return (
          <div
            key={producto.producto_id}
            className={cn(
              isDeleting ? "list-item-exit" : "group",
              "flex items-center justify-between p-3 bg-card border rounded-lg",
              "hover:bg-accent/50 transition-all duration-200",
              isLowStock && "border-destructive/30 bg-destructive/5"
            )}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-card-foreground truncate">
                  {producto.producto_nombre}
                </h3>
                {isLowStock && (
                  <Badge variant="destructive" className="text-xs flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {t.inventory.lowStock}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  <span>Stock: {producto.stock_actual} / {producto.stock_minimo}</span>
                </div>
                <span>•</span>
                <span className="font-medium text-primary">
                  ${producto.precio?.toLocaleString() || 0}
                </span>
                {producto.categoria && (
                  <>
                    <span>•</span>
                    <Badge variant="outline" className="text-xs">
                      {producto.categoria.categoria_nombre}
                    </Badge>
                  </>
                )}
              </div>
            </div>

            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onView(producto)}
                className="h-8 w-8 p-0 hover:bg-primary/10"
              >
                <Eye className="h-4 w-4" />
              </Button>
              {canEdit && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(producto)}
                    className="h-8 w-8 p-0 hover:bg-secondary/10"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(producto.producto_id)}
                    disabled={isDeleting}
                    className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
