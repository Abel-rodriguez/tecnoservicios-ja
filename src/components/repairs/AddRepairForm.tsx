
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { RepairForm } from "./RepairForm";
import { useI18n } from "@/contexts/I18nContext";

export function AddRepairForm() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {t.repairs.newRepair}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.repairs.createNewRepair}</DialogTitle>
          <DialogDescription>
            {t.repairs.createRepairDescription}
          </DialogDescription>
        </DialogHeader>
        <RepairForm onSuccess={handleSuccess} />
      </DialogContent>
    </Dialog>
  );
}
