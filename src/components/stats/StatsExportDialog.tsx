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

type ExportType = 'tickets' | 'repairs' | 'deliveries' | 'clients';

interface StatsExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExport: (
    format: 'pdf' | 'excel',
    exportType: ExportType,
    scope: 'current' | 'all',
    columns: string[],
    startRecord?: number,
    endRecord?: number
  ) => Promise<void>;
  currentPageItems: number;
  totalFilteredItems: number;
}

export function StatsExportDialog({
  open,
  onOpenChange,
  onExport,
  currentPageItems,
  totalFilteredItems,
}: StatsExportDialogProps) {
  const { t } = useI18n();
  const [format, setFormat] = useState<'pdf' | 'excel'>('excel');
  const [exportType, setExportType] = useState<ExportType>('tickets');
  const [scope, setScope] = useState<'current' | 'all'>('all');
  const [isExporting, setIsExporting] = useState(false);
  const [startRecord, setStartRecord] = useState<string>('');
  const [endRecord, setEndRecord] = useState<string>('');
  
  // Columnas según tipo
  const getColumns = (): ExportColumn[] => {
    switch (exportType) {
      case 'tickets':
        return [
          { id: 'tic_id', label: t.stats.exportOptions.columns.ticketId, enabled: true },
          { id: 'tic_fecha', label: t.stats.exportOptions.columns.date, enabled: true },
          { id: 'cliente', label: t.stats.exportOptions.columns.client, enabled: true },
          { id: 'electrodomestico', label: t.stats.exportOptions.columns.equipment, enabled: true },
          { id: 'falla', label: t.stats.exportOptions.columns.fault, enabled: true },
          { id: 'creado_por', label: t.stats.exportOptions.columns.createdBy, enabled: true },
          { id: 'notas', label: t.stats.exportOptions.columns.notes, enabled: false },
        ];
      case 'repairs':
        return [
          { id: 'rep_id', label: t.stats.exportOptions.columns.repairId, enabled: true },
          { id: 'rep_fecha_inicio', label: t.stats.exportOptions.columns.startDate, enabled: true },
          { id: 'rep_fecha_fin', label: t.stats.exportOptions.columns.endDate, enabled: true },
          { id: 'cliente', label: t.stats.exportOptions.columns.client, enabled: true },
          { id: 'electrodomestico', label: t.stats.exportOptions.columns.equipment, enabled: true },
          { id: 'falla', label: t.stats.exportOptions.columns.fault, enabled: true },
          { id: 'estado', label: t.stats.exportOptions.columns.status, enabled: true },
        ];
      case 'deliveries':
        return [
          { id: 'entrega_id', label: t.stats.exportOptions.columns.deliveryId, enabled: true },
          { id: 'fecha_entrega', label: t.stats.exportOptions.columns.deliveryDate, enabled: true },
          { id: 'cliente', label: t.stats.exportOptions.columns.client, enabled: true },
          { id: 'monto_pagado', label: t.stats.exportOptions.columns.amountPaid, enabled: true },
          { id: 'notas', label: t.stats.exportOptions.columns.notes, enabled: false },
        ];
      case 'clients':
        return [
          { id: 'cliente_id', label: t.stats.exportOptions.columns.clientId, enabled: true },
          { id: 'cli_nombre', label: t.stats.exportOptions.columns.name, enabled: true },
          { id: 'cli_cedula', label: t.stats.exportOptions.columns.idNumber, enabled: true },
          { id: 'cli_telefono', label: t.stats.exportOptions.columns.phone, enabled: true },
          { id: 'cli_fecha_registro', label: t.stats.exportOptions.columns.registrationDate, enabled: true },
        ];
      default:
        return [];
    }
  };

  const [columns, setColumns] = useState<ExportColumn[]>(getColumns());

  // Actualizar columnas cuando cambia el tipo de export
  React.useEffect(() => {
    setColumns(getColumns());
  }, [exportType]);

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
      toast.error(t.settings.audit.exportError);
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
      await onExport(format, exportType, scope, enabledColumns, start, end);
      onOpenChange(false);
      toast.success('Exportación completada exitosamente');
    } catch (error) {
      toast.error('Error al exportar los datos');
      console.error('Export error:', error);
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
          {/* Tipo de Datos */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">{t.stats.exportOptions.exportType}</Label>
            <RadioGroup value={exportType} onValueChange={(value: ExportType) => setExportType(value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="tickets" id="tickets" />
                <Label htmlFor="tickets" className="font-normal cursor-pointer">
                  {t.stats.exportOptions.types.tickets}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="repairs" id="repairs" />
                <Label htmlFor="repairs" className="font-normal cursor-pointer">
                  {t.stats.exportOptions.types.repairs}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="deliveries" id="deliveries" />
                <Label htmlFor="deliveries" className="font-normal cursor-pointer">
                  {t.stats.exportOptions.types.deliveries}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="clients" id="clients" />
                <Label htmlFor="clients" className="font-normal cursor-pointer">
                  {t.stats.exportOptions.types.clients}
                </Label>
              </div>
            </RadioGroup>
          </div>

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
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={selectAllColumns}
                  className="h-8 text-xs"
                >
                  {t.settings.audit.selectAll}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={deselectAllColumns}
                  className="h-8 text-xs"
                >
                  {t.settings.audit.deselectAll}
                </Button>
              </div>
            </div>
            <ScrollArea className="h-[200px] rounded-md border p-4">
              <div className="space-y-3">
                {columns.map((column) => (
                  <div key={column.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={column.id}
                      checked={column.enabled}
                      onCheckedChange={() => toggleColumn(column.id)}
                    />
                    <Label
                      htmlFor={column.id}
                      className="text-sm font-normal cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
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
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isExporting}
          >
            {t.common.cancel}
          </Button>
          <Button
            type="button"
            onClick={handleExport}
            disabled={isExporting || enabledCount === 0}
          >
            {isExporting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t.settings.audit.exporting}
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                {t.settings.audit.export}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
