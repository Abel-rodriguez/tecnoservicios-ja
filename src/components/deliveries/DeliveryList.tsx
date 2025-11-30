import React from 'react';
import { DeliveryCard } from './DeliveryCard';
import { CompactDeliveryList } from './CompactDeliveryList';
import { useI18n } from '@/contexts/I18nContext';

interface DeliveryListProps {
  entregas: any[];
  onViewDetails: (entrega: any) => void;
  isLoading: boolean;
  searchTerm: string;
  isCompact?: boolean;
}

export function DeliveryList({ entregas, onViewDetails, isLoading, searchTerm, isCompact = false }: DeliveryListProps) {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div 
            key={index} 
            className="list-item-fade"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="bg-muted rounded-lg h-32 animate-pulse"></div>
          </div>
        ))}
      </div>
    );
  }

  if (entregas.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-muted-foreground/20 rounded-full"></div>
        </div>
        <h3 className="text-lg font-medium text-card-foreground mb-2">
          {t.deliveries.noDeliveriesAvailable}
        </h3>
        <p className="text-muted-foreground">
          {searchTerm 
            ? t.deliveries.noDeliveriesFoundSearch 
            : t.deliveries.noDeliveriesRegistered}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {isCompact ? (
        <CompactDeliveryList
          entregas={entregas}
          onViewDetails={onViewDetails}
        />
      ) : (
        entregas.map((entrega, index) => (
          <div
            key={entrega.tic_id}
            className="list-item-fade"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <DeliveryCard
              entrega={entrega}
              onViewDetails={onViewDetails}
            />
          </div>
        ))
      )}
    </div>
  );
}
