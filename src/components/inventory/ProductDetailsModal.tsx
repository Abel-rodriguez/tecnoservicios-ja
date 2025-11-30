import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, DollarSign, MapPin, AlertTriangle, Calendar, Hash, Tag, X } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface ProductDetailsModalProps {
  product: any;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const { t } = useI18n();

  if (!product) return null;

  const isLowStock = product.stock_actual <= product.stock_minimo;
  const isOutOfStock = product.stock_actual === 0;
  const stockPercentage = product.stock_minimo > 0 ? (product.stock_actual / product.stock_minimo) * 100 : 100;

  const getStockStatus = () => {
    if (isOutOfStock) return { label: t.inventory.outOfStock, variant: 'destructive' as const };
    if (isLowStock) return { label: t.inventory.lowStock, variant: 'destructive' as const };
    return { label: 'En stock', variant: 'secondary' as const };
  };

  const stockStatus = getStockStatus();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] sm:w-full max-w-2xl p-3 sm:p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-2">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-lg sm:text-xl font-bold pr-8">
                {product.producto_nombre}
              </DialogTitle>
              {product.descripcion && (
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {product.descripcion}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant={stockStatus.variant} className="text-xs flex items-center gap-1">
              {isLowStock && <AlertTriangle className="h-3 w-3" />}
              {stockStatus.label}
            </Badge>
            
            {product.categorias_inventario && (
              <Badge variant="secondary" className="text-xs">
                {product.categorias_inventario.categoria_nombre}
              </Badge>
            )}
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Price Card */}
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.inventory.price}</p>
                    <p className="text-2xl font-bold text-green-600">
                      ${Number(product.precio).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{t.inventory.totalValue}</p>
                  <p className="text-lg font-semibold text-green-600">
                    ${(Number(product.precio) * Number(product.stock_actual)).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stock Information Card */}
          <Card>
            <CardContent className="p-3 sm:p-4 space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  {t.inventory.stock}
                </h3>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{t.inventory.currentStock}</p>
                  <p className={`text-2xl font-bold ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
                    {product.stock_actual}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{t.inventory.minimumStock}</p>
                  <p className="text-2xl font-bold text-muted-foreground">
                    {product.stock_minimo}
                  </p>
                </div>
              </div>

              {/* Stock Progress Bar */}
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">Nivel de stock</p>
                <div className="w-full bg-muted rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-300 ${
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
                <p className="text-xs text-right text-muted-foreground">
                  {Math.round(stockPercentage)}% del mínimo
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Product Details Card */}
          <Card>
            <CardContent className="p-3 sm:p-4 space-y-3">
              <h3 className="text-sm font-semibold">Detalles del producto</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {product.codigo_producto && (
                  <div className="flex items-start gap-2 p-2 bg-muted/50 rounded-lg">
                    <Hash className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{t.inventory.code}</p>
                      <p className="font-medium font-mono truncate">{product.codigo_producto}</p>
                    </div>
                  </div>
                )}

                {product.lote && (
                  <div className="flex items-start gap-2 p-2 bg-muted/50 rounded-lg">
                    <Tag className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{t.inventory.batch}</p>
                      <p className="font-medium truncate">{product.lote}</p>
                    </div>
                  </div>
                )}

                {product.ubicacion && (
                  <div className="flex items-start gap-2 p-2 bg-muted/50 rounded-lg sm:col-span-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground">{t.table.location}</p>
                      <p className="font-medium">{product.ubicacion}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          {(product.created_at || product.updated_at || product.creado_por || product.modificado_por) && (
            <Card>
              <CardContent className="p-3 sm:p-4 space-y-2">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Registro
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {product.created_at && (
                    <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Creado</p>
                        <p className="font-medium">
                          {new Date(product.created_at).toLocaleDateString('es-CO')}
                        </p>
                        {product.creado_por && (
                          <p className="text-muted-foreground text-[10px] mt-0.5">
                            Por: {product.creado_por}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {product.updated_at && (
                    <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Actualizado</p>
                        <p className="font-medium">
                          {new Date(product.updated_at).toLocaleDateString('es-CO')}
                        </p>
                        {product.modificado_por && (
                          <p className="text-muted-foreground text-[10px] mt-0.5">
                            Por: {product.modificado_por}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <Button onClick={onClose} variant="outline" size="sm">
            <X className="h-4 w-4 mr-1" />
            {t.common.close}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
