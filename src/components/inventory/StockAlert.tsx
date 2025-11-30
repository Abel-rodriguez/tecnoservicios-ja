
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface StockAlertProps {
  productosStockBajo: any[];
}

export const StockAlert: React.FC<StockAlertProps> = ({ productosStockBajo }) => {
  const { t } = useI18n();

  if (productosStockBajo.length === 0) return null;

  return (
    <Card className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/20">
      <CardHeader>
        <CardTitle className="flex items-center text-amber-800 dark:text-amber-400">
          <AlertTriangle className="h-5 w-5 mr-2" />
          {t.inventory.lowStockProducts} ({productosStockBajo.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {productosStockBajo.map((producto, index) => (
            <div 
              key={producto.producto_id} 
              className="card-stagger flex justify-between items-center p-3 bg-card rounded border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div>
                <p className="font-medium">{producto.producto_nombre}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t.inventory.stock}: {producto.stock_actual}
                </p>
              </div>
              <Badge variant="destructive">{t.inventory.lowStock}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
