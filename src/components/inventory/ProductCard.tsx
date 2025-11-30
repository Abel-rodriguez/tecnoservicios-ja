
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, Package, MapPin, DollarSign, AlertTriangle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useOptimizedPermissions } from '@/hooks/useOptimizedAuth';

interface ProductCardProps {
  producto: any;
  onEdit: (product: any) => void;
  onDelete: (id: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  producto,
  onEdit,
  onDelete
}) => {
  const { t } = useI18n();
  const { canEditInventory, isAdmin } = useOptimizedPermissions();
  const isLowStock = producto.stock_actual <= producto.stock_minimo;
  const stockPercentage = producto.stock_minimo > 0 ? (producto.stock_actual / producto.stock_minimo) * 100 : 100;

  return (
    <Card className="relative hover:shadow-2xl transition-all duration-300 group overflow-hidden border-border/50 hover:border-primary/30 bg-gradient-to-br from-card via-card to-accent/5">
      {/* Stock Alert Indicator */}
      {isLowStock && (
        <div className="absolute top-2 right-2 z-10 animate-pulse">
          <Badge variant="destructive" className="text-xs flex items-center gap-1 font-medium shadow-lg bg-gradient-to-r from-destructive/20 to-destructive/10">
            <AlertTriangle className="h-3 w-3" />
            {t.inventory.lowStock}
          </Badge>
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base md:text-lg line-clamp-2 group-hover:text-primary transition-colors">
              {producto.producto_nombre}
            </CardTitle>
            {producto.descripcion && (
              <CardDescription className="text-sm mt-1 line-clamp-2">
                {producto.descripcion}
              </CardDescription>
            )}
          </div>
          <div className="flex space-x-1 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
            {canEditInventory && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(producto)}
                className="h-8 w-8 p-0 hover:bg-primary/10 hover:scale-110 transition-all duration-200"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {isAdmin && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(producto.producto_id)}
                className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive hover:scale-110 transition-all duration-200"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Category Badge */}
        {producto.categorias_inventario && (
          <Badge variant="secondary" className="w-fit text-xs font-medium bg-secondary/30 border-secondary/20">
            {producto.categorias_inventario.categoria_nombre}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{t.inventory.price}:</span>
          </div>
          <span className="font-semibold text-lg text-green-600">
            ${Number(producto.precio).toLocaleString()}
          </span>
        </div>

        {/* Stock Information */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.inventory.stock}:</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-medium ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
                {producto.stock_actual}
              </span>
              <span className="text-xs text-muted-foreground">
                / {producto.stock_minimo} {t.inventory.min}
              </span>
            </div>
          </div>
          
          {/* Stock Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                isLowStock 
                  ? 'bg-red-500' 
                  : stockPercentage > 150 
                    ? 'bg-green-500' 
                    : 'bg-yellow-500'
              }`}
              style={{ 
                width: `${Math.min(Math.max(stockPercentage, 10), 100)}%` 
              }}
            />
          </div>
        </div>

        {/* Location */}
        {producto.ubicacion && (
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{t.table.location}:</span>
            <Badge variant="outline" className="text-xs">
              {producto.ubicacion}
            </Badge>
          </div>
        )}

        {/* Additional Product Info */}
        <div className="pt-2 border-t border-muted">
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            {producto.codigo_producto && (
              <div>
                <span className="font-medium">{t.inventory.code}:</span>
                <div>{producto.codigo_producto}</div>
              </div>
            )}
            {producto.lote && (
              <div>
                <span className="font-medium">{t.inventory.batch}:</span>
                <div>{producto.lote}</div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
