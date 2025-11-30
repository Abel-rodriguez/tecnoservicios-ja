import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MoreVertical, 
  Package,
  AlertTriangle,
  DollarSign,
  MapPin,
  Hash,
  Tag,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useHapticFeedback } from '@/hooks/useMobileGestures';
import { useI18n } from '@/contexts/I18nContext';

interface MobileInventoryCardProps {
  product: {
    producto_id: number;
    producto_nombre: string;
    descripcion?: string;
    precio?: number;
    stock_actual: number;
    stock_minimo: number;
    ubicacion?: string;
    codigo_producto?: string;
    lote?: string;
    categoria?: {
      categoria_nombre: string;
    };
  };
  onView?: (product: any) => void;
  onEdit?: (product: any) => void;
  onDelete?: (id: number) => void;
  isDeleting?: boolean;
  className?: string;
}

export const MobileInventoryCard: React.FC<MobileInventoryCardProps> = ({
  product,
  onView,
  onEdit,
  onDelete,
  isDeleting = false,
  className,
}) => {
  const { lightImpact } = useHapticFeedback();
  const { t } = useI18n();

  const isLowStock = product.stock_actual <= product.stock_minimo;
  const isOutOfStock = product.stock_actual === 0;

  const getStockStatus = () => {
    if (isOutOfStock) return { variant: 'destructive' as const, label: t.inventory.outOfStock };
    if (isLowStock) return { variant: 'secondary' as const, label: t.inventory.lowStock };
    return { variant: 'default' as const, label: 'En stock' };
  };

  const stockStatus = getStockStatus();

  const handleAction = (action: () => void) => {
    lightImpact();
    action();
  };

  return (
    <Card className={`transition-all duration-200 active:scale-[0.98] overflow-hidden ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2 mb-1">
              <Package className="h-4 w-4 text-primary flex-shrink-0" />
              <p className="font-semibold text-sm truncate">
                {product.producto_nombre}
              </p>
            </div>
            {product.categoria && (
              <div className="flex items-center gap-1 mb-1">
                <Tag className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                <p className="text-xs text-muted-foreground truncate">
                  {product.categoria.categoria_nombre}
                </p>
              </div>
            )}
            <Badge variant={stockStatus.variant} className="text-xs flex-shrink-0">
              {stockStatus.label}
            </Badge>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={(e) => e.stopPropagation()}
                disabled={isDeleting}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {onEdit && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAction(() => onEdit(product));
                  }}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  {t.common.edit}
                </DropdownMenuItem>
              )}
              {onDelete && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAction(() => onDelete(product.producto_id));
                    }}
                    className="text-destructive focus:text-destructive"
                    disabled={isDeleting}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {isDeleting ? 'Eliminando...' : t.common.delete}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-3 overflow-hidden">
        {/* Stock y precio */}
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">{t.inventory.stock}</p>
              <p className={`text-sm font-semibold ${
                isOutOfStock ? 'text-red-600' : isLowStock ? 'text-yellow-600' : 'text-green-600'
              }`}>
                {product.stock_actual}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Mínimo</p>
              <p className="text-sm font-medium text-muted-foreground">
                {product.stock_minimo}
              </p>
            </div>
          </div>
          
          {product.precio && product.precio > 0 && (
            <div className="flex items-center gap-1 flex-shrink-0">
              <DollarSign className="h-4 w-4 text-green-600" />
              <span className="text-sm font-semibold text-green-600 whitespace-nowrap">
                ${product.precio.toFixed(2)}
              </span>
            </div>
          )}
        </div>

        {/* Descripción */}
        {product.descripcion && (
          <p className="text-xs text-muted-foreground line-clamp-2 break-words">
            {product.descripcion}
          </p>
        )}

        {/* Información adicional */}
        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground overflow-hidden">
          {product.codigo_producto && (
            <div className="flex items-center gap-1 overflow-hidden">
              <Hash className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">{product.codigo_producto}</span>
            </div>
          )}
          
          {product.ubicacion && (
            <div className="flex items-center gap-1 overflow-hidden">
              <MapPin className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">{product.ubicacion}</span>
            </div>
          )}
        </div>

        {/* Alerta de stock bajo */}
        {isLowStock && !isOutOfStock && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <p className="text-xs text-yellow-800">
                Stock bajo - Reabastecer pronto
              </p>
            </div>
          </div>
        )}

        {/* Botón de acción principal */}
        {onView && (
          <Button
            variant="outline"
            size="sm"
            className="w-full h-8"
            onClick={() => handleAction(() => onView(product))}
            disabled={isDeleting}
          >
            <Eye className="mr-2 h-4 w-4" />
            {t.common.viewDetails || 'Ver detalles'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};