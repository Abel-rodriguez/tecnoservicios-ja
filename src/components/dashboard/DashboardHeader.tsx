import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Filter } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
interface DashboardHeaderProps {
  onNewRepair: () => void;
}
export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onNewRepair
}) => {
  const {
    t
  } = useI18n();
  return <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:justify-between md:items-center bg-gradient-to-r from-background via-background to-accent/5 p-4 md:p-6 rounded-xl border shadow-sm">
      <div className="space-y-1">
        <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          {t.dashboard.title}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          {t.dashboard.welcome}
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={onNewRepair} className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105" size="lg">
          <Plus className="mr-2 h-4 w-4" />
          {t.dashboard.newRepair}
        </Button>
        
      </div>
    </div>;
};
export default DashboardHeader;