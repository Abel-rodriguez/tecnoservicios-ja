import React from 'react';
import { MobileInventoryCard } from './MobileInventoryCard';
import { useI18n } from '@/contexts/I18nContext';
import { Package } from 'lucide-react';

interface MobileInventoryListProps {
  products: any[];
  onViewProduct?: (product: any) => void;
  onEditProduct?: (product: any) => void;
  onDeleteProduct?: (id: number) => void;
  isLoading?: boolean;
}

export const MobileInventoryList: React.FC<MobileInventoryListProps> = ({
  products,
  onViewProduct,
  onEditProduct,
  onDeleteProduct,
  isLoading = false,
}) => {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-muted animate-pulse rounded-lg h-52"></div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Package className="h-12 w-12 text-muted-foreground opacity-50 mb-4" />
        <h3 className="text-lg font-medium mb-2">No hay productos</h3>
        <p className="text-muted-foreground text-sm">
          No se encontraron productos para mostrar
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {products.map((product) => (
        <MobileInventoryCard
          key={product.producto_id}
          product={product}
          onView={onViewProduct}
          onEdit={onEditProduct}
          onDelete={onDeleteProduct}
        />
      ))}
    </div>
  );
};