
import React from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { useI18n } from '@/contexts/I18nContext';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startIndex: number;
  endIndex: number;
  totalItems: number;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  hasNextPage,
  hasPreviousPage,
  startIndex,
  endIndex,
  totalItems
}: PaginationControlsProps) {
  const { t } = useI18n();
  const [isChanging, setIsChanging] = React.useState(false);

  const handlePageChange = (page: number) => {
    setIsChanging(true);
    onPageChange(page);
    
    // Scroll suave al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Resetear animación después de completarse
    setTimeout(() => setIsChanging(false), 300);
  };

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      <div className="text-sm text-muted-foreground animate-fade-in">
        {t.pagination.showing} {startIndex} {t.pagination.to} {endIndex} {t.pagination.of} {totalItems} {t.pagination.elements}
      </div>
      
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious 
              onClick={() => hasPreviousPage && handlePageChange(currentPage - 1)}
              className={`transition-all duration-200 ${!hasPreviousPage ? 'pointer-events-none opacity-50' : 'cursor-pointer hover:scale-105'}`}
            />
          </PaginationItem>
          
          {getVisiblePages().map((page, index) => (
            <PaginationItem key={index}>
              {page === '...' ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  onClick={() => typeof page === 'number' && handlePageChange(page)}
                  isActive={page === currentPage}
                  className={`cursor-pointer transition-all duration-200 ${
                    page === currentPage 
                      ? 'scale-110' 
                      : 'hover:scale-105'
                  }`}
                >
                  {page}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
          
          <PaginationItem>
            <PaginationNext 
              onClick={() => hasNextPage && handlePageChange(currentPage + 1)}
              className={`transition-all duration-200 ${!hasNextPage ? 'pointer-events-none opacity-50' : 'cursor-pointer hover:scale-105'}`}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
