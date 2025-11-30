import { useState, useEffect } from 'react';

type ViewMode = 'compact' | 'expanded';

export function useViewMode(storageKey: string = 'viewMode') {
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const saved = localStorage.getItem(storageKey);
    return (saved as ViewMode) || 'expanded';
  });

  useEffect(() => {
    localStorage.setItem(storageKey, viewMode);
  }, [viewMode, storageKey]);

  const toggleViewMode = () => {
    setViewMode(prev => prev === 'compact' ? 'expanded' : 'compact');
  };

  return { viewMode, setViewMode, toggleViewMode, isCompact: viewMode === 'compact' };
}
