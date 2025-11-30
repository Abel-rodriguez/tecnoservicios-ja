import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, MoreVertical } from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useSwipeGestures, useHapticFeedback } from '@/hooks/useMobileGestures';
import { cn } from '@/lib/utils';

interface MobileCardAction {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClick: () => void;
  variant?: 'default' | 'destructive';
}

interface MobileCardProps {
  title: string;
  subtitle?: string;
  content?: React.ReactNode;
  badge?: {
    text: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  };
  onClick?: () => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  actions?: MobileCardAction[];
  className?: string;
  children?: React.ReactNode;
}

export const MobileCard: React.FC<MobileCardProps> = ({
  title,
  subtitle,
  content,
  badge,
  onClick,
  onSwipeLeft,
  onSwipeRight,
  actions,
  className,
  children,
}) => {
  const { lightImpact } = useHapticFeedback();
  
  const swipeGestures = useSwipeGestures({
    onSwipeLeft: () => {
      lightImpact();
      onSwipeLeft?.();
    },
    onSwipeRight: () => {
      lightImpact();
      onSwipeRight?.();
    },
    threshold: 100,
  });

  const handleClick = () => {
    lightImpact();
    onClick?.();
  };

  return (
    <Card 
      className={cn(
        'relative overflow-hidden transition-all duration-200 active:scale-[0.98]',
        onClick && 'cursor-pointer hover:shadow-md',
        className
      )}
      onClick={onClick ? handleClick : undefined}
      {...swipeGestures}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between overflow-hidden">
          <div className="flex-1 min-w-0 overflow-hidden">
            <CardTitle className="text-base font-semibold truncate min-w-0">{title}</CardTitle>
            {subtitle && (
              <p className="text-sm text-muted-foreground mt-1 truncate min-w-0">{subtitle}</p>
            )}
          </div>
          
          <div className="flex items-center space-x-2 ml-2">
            {badge && (
              <Badge variant={badge.variant || 'default'} className="text-xs">
                {badge.text}
              </Badge>
            )}
            
            {actions && actions.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {actions.map((action, index) => (
                    <DropdownMenuItem
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        lightImpact();
                        action.onClick();
                      }}
                      className={action.variant === 'destructive' ? 'text-destructive focus:text-destructive' : ''}
                    >
                      {action.icon && <action.icon className="mr-2 h-4 w-4" />}
                      {action.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            
            {onClick && !actions && (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </div>
      </CardHeader>

      {(content || children) && (
        <CardContent className="pt-0">
          {content && (
            <div className="text-sm text-foreground">
              {content}
            </div>
          )}
          {children}
        </CardContent>
      )}
    </Card>
  );
};

// Mobile-optimized list component
interface MobileListProps {
  items: Array<{
    id: string;
    title: string;
    subtitle?: string;
    badge?: { text: string; variant?: 'default' | 'secondary' | 'destructive' | 'outline' };
    onClick?: () => void;
    onSwipeLeft?: () => void;
    onSwipeRight?: () => void;
    actions?: MobileCardAction[];
  }>;
  onRefresh?: () => void;
  isLoading?: boolean;
  emptyMessage?: string;
  className?: string;
}

export const MobileList: React.FC<MobileListProps> = ({
  items,
  onRefresh,
  isLoading,
  emptyMessage = 'No hay elementos para mostrar',
  className,
}) => {
  if (isLoading) {
    return (
      <div className={cn('space-y-3', className)}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-muted-foreground text-center">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => (
        <MobileCard
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          badge={item.badge}
          onClick={item.onClick}
          onSwipeLeft={item.onSwipeLeft}
          onSwipeRight={item.onSwipeRight}
          actions={item.actions}
        />
      ))}
    </div>
  );
};