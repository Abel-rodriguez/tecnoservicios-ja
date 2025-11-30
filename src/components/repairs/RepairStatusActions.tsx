import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/contexts/I18nContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ChevronDown, CheckCircle, XCircle, AlertTriangle, Clock, Search, Package, Wrench, Truck } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { useRepairStates, getStateIcon, getStateColor, isFinalState } from '@/hooks/useRepairStates';

interface RepairStatusActionsProps {
  repairId: number;
  currentStatus?: string;
  onStatusChange?: () => void;
}

const getIconComponent = (iconName: string) => {
  const icons: Record<string, React.ComponentType<any>> = {
    'Clock': Clock,
    'Search': Search,
    'Package': Package,
    'Wrench': Wrench,
    'CheckCircle': CheckCircle,
    'Truck': Truck,
    'XCircle': XCircle,
    'AlertTriangle': AlertTriangle,
  };
  return icons[iconName] || Clock;
};

export function RepairStatusActions({ repairId, currentStatus, onStatusChange }: RepairStatusActionsProps) {
  const { t } = useI18n();
  const [selectedStatus, setSelectedStatus] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const queryClient = useQueryClient();
  const { data: repairStates = [], isLoading } = useRepairStates();

  const handleStatusSelect = (status: any) => {
    setSelectedStatus(status);
    setShowConfirmDialog(true);
  };

  const confirmStatusChange = async () => {
    if (!selectedStatus) return;

    setIsUpdating(true);
    try {
      // Insertar nuevo estado en reparacion_estado
      const { error } = await supabase
        .from('reparacion_estado')
        .insert({
          rep_id: repairId,
          est_rep_id: selectedStatus.id
        });

      if (error) {
        throw error;
      }

      // Si es un estado final, actualizar fecha de fin en reparacion
      if (isFinalState(selectedStatus.label)) {
        const { error: updateError } = await supabase
          .from('reparacion')
          .update({ rep_fecha_fin: new Date().toISOString() })
          .eq('rep_id', repairId);

        if (updateError) {
          console.error('Error actualizando fecha fin:', updateError);
        }
      }

      toast.success(`${t.repairs.statusUpdatedTo} ${selectedStatus.label}`);
      
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: ['reparaciones_detalle'] });
      queryClient.invalidateQueries({ queryKey: ['estado_reparacion', repairId] });
      
      onStatusChange?.();
    } catch (error: any) {
      console.error('Error actualizando estado:', error);
      toast.error(`${t.repairs.errorUpdatingStatus} ${error.message}`);
    } finally {
      setIsUpdating(false);
      setShowConfirmDialog(false);
      setSelectedStatus(null);
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="h-8">
            {t.repairs.changeStatus}
            <ChevronDown className="ml-1 h-3 w-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {isLoading ? (
            <DropdownMenuItem disabled>{t.repairs.loadingStates}</DropdownMenuItem>
          ) : (
            repairStates.map((state) => {
              const IconComponent = getIconComponent(getStateIcon(state.est_rep_estado));
              const isCurrentState = currentStatus === state.est_rep_estado;
              return (
                <DropdownMenuItem
                  key={state.est_rep_id}
                  onClick={() => handleStatusSelect({
                    id: state.est_rep_id,
                    label: state.est_rep_estado
                  })}
                  className="cursor-pointer"
                  disabled={isCurrentState}
                >
                  <IconComponent className={`mr-2 h-4 w-4 ${getStateColor(state.est_rep_estado)}`} />
                  <span className={isCurrentState ? 'text-muted-foreground' : ''}>
                    {state.est_rep_estado}
                    {isCurrentState && ` ${t.repairs.current}`}
                  </span>
                </DropdownMenuItem>
              );
            })
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.repairs.confirmStatusChange}</AlertDialogTitle>
            <AlertDialogDescription>
              {t.repairs.confirmStatusChangeDescription} "{selectedStatus?.label}"?
              {selectedStatus?.label && isFinalState(selectedStatus.label) && 
                ` ${t.repairs.finalStateWarning}`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isUpdating}>
              {t.repairs.cancel}
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmStatusChange}
              disabled={isUpdating}
            >
              {isUpdating ? t.repairs.updating : t.repairs.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}