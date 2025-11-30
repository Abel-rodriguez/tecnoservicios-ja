import React from 'react';
import { Button } from '@/components/ui/button';
import { LayoutGrid, List } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ViewModeToggleProps {
  isCompact: boolean;
  onToggle: () => void;
}

export function ViewModeToggle({ isCompact, onToggle }: ViewModeToggleProps) {
  const { t } = useI18n();

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={onToggle}
            className="hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
          >
            {isCompact ? (
              <LayoutGrid className="h-4 w-4" />
            ) : (
              <List className="h-4 w-4" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{isCompact ? t.common.expandedView : t.common.compactView}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
