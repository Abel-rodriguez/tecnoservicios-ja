import React, { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

interface InfiniteScrollContainerProps {
  children: React.ReactNode;
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  isFetchingNextPage: boolean;
}

export function InfiniteScrollContainer({
  children,
  onLoadMore,
  hasMore,
  isLoading,
  isFetchingNextPage
}: InfiniteScrollContainerProps) {
  const observerTarget = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Evitar cargas múltiples con un flag de referencia
        if (
          entries[0].isIntersecting && 
          hasMore && 
          !isFetchingNextPage && 
          !isLoading &&
          !loadingRef.current
        ) {
          loadingRef.current = true;
          onLoadMore();
          // Reset flag después de un delay
          setTimeout(() => {
            loadingRef.current = false;
          }, 1000);
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '200px'
      }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, isFetchingNextPage, isLoading, onLoadMore]);

  return (
    <>
      <div className="animate-fade-in">
        {children}
      </div>
      <div ref={observerTarget} className="flex justify-center py-8 min-h-[80px]">
        {hasMore && isFetchingNextPage && (
          <div className="flex items-center gap-2 text-muted-foreground animate-fade-in">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Cargando más...</span>
          </div>
        )}
      </div>
    </>
  );
}
