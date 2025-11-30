import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Download } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { toast } from 'sonner';

type ExportColumn = {
  id: string;
  label: string;
  enabled: boolean;
};

interface AuditExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExport: (format: 'pdf' | 'excel', scope: 'current' | 'all', columns: string[], startRecord?: number, endRecord?: number) => Promise<void>;
  currentPageItems: number;
  totalFilteredItems: number;
}

export function AuditExportDialog({
  open,
  onOpenChange,
  onExport,
  currentPageItems,
  totalFilteredItems,
}: AuditExportDialogProps) {
  const { t } = useI18n();
  const [format, setFormat] = useState<'pdf' | 'excel'>('excel');
  const [scope, setScope] = useState<'current' | 'all'>('all');
  const [isExporting, setIsExporting] = useState(false);
  const [startRecord, setStartRecord] = useState<string>('');
  const [endRecord, setEndRecord] = useState<string>('');
  
  const [columns, setColumns] = useState<ExportColumn[]>([
    { id: 'fecha_accion', label: t.settings.audit.dateTime, enabled: true },
    { id: 'tabla_afectada', label: t.settings.audit.table, enabled: true },
    { id: 'accion', label: t.settings.audit.action, enabled: true },
    { id: 'usuario', label: t.settings.audit.user, enabled: true },
    { id: 'registro_id', label: t.settings.audit.recordId, enabled: true },
    { id: 'ip_usuario', label: t.settings.audit.ip, enabled: true },
    { id: 'user_agent', label: t.settings.audit.userAgent, enabled: false },
    { id: 'valores_anteriores', label: t.settings.audit.previousValues, enabled: false },
    { id: 'valores_nuevos', label: t.settings.audit.newValues, enabled: false },
  ]);

  const toggleColumn = (columnId: string) => {
    setColumns(prev =>
      prev.map(col =>
        col.id === columnId ? { ...col, enabled: !col.enabled } : col
      )
    );
  };

  const selectAllColumns = () => {
    setColumns(prev => prev.map(col => ({ ...col, enabled: true })));
  };

  const deselectAllColumns = () => {
    setColumns(prev => prev.map(col => ({ ...col, enabled: false })));
  };

  const handleExport = async () => {
    const enabledColumns = columns.filter(col => col.enabled).map(col => col.id);
    
    if (enabledColumns.length === 0) {
      return;
    }

    // Validate range if provided
    const start = startRecord ? parseInt(startRecord) : undefined;
    const end = endRecord ? parseInt(endRecord) : undefined;

    if (start && end && start > end) {
      toast.error(t.settings.audit.invalidRange);
      return;
    }

    setIsExporting(true);
    try {
      await onExport(format, scope, enabledColumns, start, end);
      onOpenChange(false);
    } finally {
      setIsExporting(false);
    }
  };

  const enabledCount = columns.filter(col => col.enabled).length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            {t.settings.audit.exportOptions}
          </DialogTitle>
          <DialogDescription>
            {t.settings.audit.configureExport}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Format Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">{t.settings.audit.exportFormat}</Label>
            <RadioGroup value={format} onValueChange={(value: 'pdf' | 'excel') => setFormat(value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pdf" id="pdf" />
                <Label htmlFor="pdf" className="font-normal cursor-pointer">
                  PDF - {t.settings.audit.pdfDescription}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="excel" id="excel" />
                <Label htmlFor="excel" className="font-normal cursor-pointer">
                  Excel - {t.settings.audit.excelDescription}
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Scope Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">{t.settings.audit.exportScope}</Label>
            <RadioGroup value={scope} onValueChange={(value: 'current' | 'all') => setScope(value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="current" id="current" />
                <Label htmlFor="current" className="font-normal cursor-pointer">
                  {t.settings.audit.currentPage} ({currentPageItems} {t.settings.audit.records})
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all" className="font-normal cursor-pointer">
                  {t.settings.audit.allFiltered} ({totalFilteredItems} {t.settings.audit.records})
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Record Range Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">{t.settings.audit.recordRange}</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startRecord" className="text-sm font-normal">
                  {t.settings.audit.fromRecord}
                </Label>
                <Input
                  id="startRecord"
                  type="number"
                  min="1"
                  placeholder="1"
                  value={startRecord}
                  onChange={(e) => setStartRecord(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endRecord" className="text-sm font-normal">
                  {t.settings.audit.toRecord}
                </Label>
                <Input
                  id="endRecord"
                  type="number"
                  min="1"
                  placeholder={totalFilteredItems.toString()}
                  value={endRecord}
                  onChange={(e) => setEndRecord(e.target.value)}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {t.settings.audit.recordRangeHelp}
            </p>
          </div>

          {/* Column Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">
                {t.settings.audit.columnsToInclude} ({enabledCount}/{columns.length})
              </Label>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={selectAllColumns}
                  className="h-7 text-xs"
                >
                  {t.settings.audit.selectAll}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={deselectAllColumns}
                  className="h-7 text-xs"
                >
                  {t.settings.audit.deselectAll}
                </Button>
              </div>
            </div>
            
            <ScrollArea className="h-[200px] border rounded-md p-4">
              <div className="space-y-3">
                {columns.map(column => (
                  <div key={column.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={column.id}
                      checked={column.enabled}
                      onCheckedChange={() => toggleColumn(column.id)}
                    />
                    <Label
                      htmlFor={column.id}
                      className="font-normal cursor-pointer flex-1"
                    >
                      {column.label}
                    </Label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isExporting}>
            {t.common.cancel}
          </Button>
          <Button onClick={handleExport} disabled={isExporting || enabledCount === 0}>
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t.settings.audit.exporting}
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                {t.settings.audit.export}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
