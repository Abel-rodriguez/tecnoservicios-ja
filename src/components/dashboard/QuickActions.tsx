
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Users, Wrench, Package } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { useNavigate } from 'react-router-dom';

interface QuickActionsProps {
  onNewRepair: () => void;
  onNewClient: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ 
  onNewRepair, 
  onNewClient 
}) => {
  const { t } = useI18n();
  const navigate = useNavigate();

  const actions = [
    {
      label: t.dashboard.newRepair,
      icon: Wrench,
      onClick: onNewRepair,
      gradient: 'from-purple-500/20 to-purple-500/5',
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-600',
      hoverScale: 'hover:scale-105',
    },
    {
      label: t.dashboard.newTicket,
      icon: Plus,
      onClick: () => navigate('/tickets'),
      gradient: 'from-blue-500/20 to-blue-500/5',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-600',
      hoverScale: 'hover:scale-105',
    },
    {
      label: t.dashboard.viewInventory,
      icon: Package,
      onClick: () => navigate('/inventory'),
      gradient: 'from-green-500/20 to-green-500/5',
      iconBg: 'bg-green-500/10',
      iconColor: 'text-green-600',
      hoverScale: 'hover:scale-105',
    },
  ];

  return (
    <Card className="overflow-hidden border-2 shadow-md">
      <CardHeader className="bg-gradient-to-r from-accent/50 to-accent/20 border-b">
        <CardTitle className="text-lg font-bold">{t.dashboard.quickActions}</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-3 p-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className={`group relative overflow-hidden rounded-xl border-2 border-border bg-gradient-to-br ${action.gradient} p-4 transition-all duration-300 ${action.hoverScale} hover:shadow-lg hover:border-primary/50 active:scale-95`}
          >
            <div className="flex flex-col items-center gap-3 relative z-10">
              <div className={`${action.iconBg} rounded-lg p-3 group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className={`h-6 w-6 ${action.iconColor}`} />
              </div>
              <span className="text-xs font-bold text-center leading-tight text-foreground">
                {action.label}
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        ))}
      </CardContent>
    </Card>
  );
};

export default QuickActions;
