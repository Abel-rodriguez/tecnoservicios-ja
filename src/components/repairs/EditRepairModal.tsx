import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { RepairForm } from './RepairForm';
import { useI18n } from '@/contexts/I18nContext';

interface EditRepairModalProps {
  isOpen: boolean;
  onClose: () => void;
  repairData: any;
  onSuccess?: () => void;
}

export function EditRepairModal({ isOpen, onClose, repairData, onSuccess }: EditRepairModalProps) {
  const { t } = useI18n();
  
  const handleSuccess = () => {
    onSuccess?.();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.repairs.editRepair}</DialogTitle>
        </DialogHeader>
        <RepairForm 
          editingRepair={repairData}
          isEditing={true}
          onSuccess={handleSuccess}
        />
      </DialogContent>
    </Dialog>
  );
}