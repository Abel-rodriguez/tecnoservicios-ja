import React from 'react';
import { MobileDeliveryCard } from './MobileDeliveryCard';
import { useI18n } from '@/contexts/I18nContext';
import { Package } from 'lucide-react';

interface MobileDeliveriesListProps {
  deliveries: any[];
  onViewDelivery?: (delivery: any) => void;
  onCallClient?: (delivery: any) => void;
  onNavigateToAddress?: (delivery: any) => void;
  isLoading?: boolean;
}

export const MobileDeliveriesList: React.FC<MobileDeliveriesListProps> = ({
  deliveries,
  onViewDelivery,
  onCallClient,
  onNavigateToAddress,
  isLoading = false,
}) => {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-muted animate-pulse rounded-lg h-32"></div>
        ))}
      </div>
    );
  }

  if (deliveries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Package className="h-12 w-12 text-muted-foreground opacity-50 mb-4" />
        <h3 className="text-lg font-medium mb-2">No hay entregas</h3>
        <p className="text-muted-foreground text-sm">
          No se encontraron entregas para mostrar
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {deliveries.map((delivery) => (
        <MobileDeliveryCard
          key={delivery.entrega_id}
          delivery={delivery}
          onView={onViewDelivery}
          onCall={onCallClient}
          onNavigate={onNavigateToAddress}
        />
      ))}
    </div>
  );
};