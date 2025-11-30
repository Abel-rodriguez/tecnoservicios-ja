
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';

interface StatusCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  className?: string;
  gradient?: string;
}

export const StatusCard: React.FC<StatusCardProps> = ({
  title,
  value,
  icon,
  description,
  className,
  gradient = 'from-primary/10 to-primary/5',
}) => {
  return (
    <Card className={`relative overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${className}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      <CardHeader className="relative flex flex-row items-center justify-between pb-2 md:pb-3 space-y-0">
        <CardTitle className="text-xs md:text-sm font-semibold text-muted-foreground line-clamp-2">{title}</CardTitle>
        <div className="p-2 md:p-2.5 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl text-primary flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </CardHeader>
      <CardContent className="relative pt-0">
        <div className="text-2xl md:text-3xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">{value}</div>
        {description && <p className="text-xs text-muted-foreground mt-1.5">{description}</p>}
      </CardContent>
    </Card>
  );
};

export default StatusCard;
