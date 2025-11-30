import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Download, X } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useI18n } from '@/contexts/I18nContext';

interface ExportPreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  exportType: string;
  exportFormat: 'pdf' | 'excel' | 'word';
  data: any[];
  companyInfo: {
    nombre_empresa: string;
    ruc?: string;
    direccion?: string;
    telefono?: string;
    email?: string;
  };
  headers: string[];
  getRowData: (item: any) => any[];
  exportFilters?: {
    startId?: string;
    endId?: string;
    startDate?: Date;
    endDate?: Date;
  };
}

export function ExportPreviewDialog({
  open,
  onOpenChange,
  onConfirm,
  exportType,
  exportFormat,
  data,
  companyInfo,
  headers,
  getRowData,
  exportFilters,
}: ExportPreviewDialogProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const { t } = useI18n();

  const handleConfirm = async () => {
    setIsConfirming(true);
    await onConfirm();
    setIsConfirming(false);
    onOpenChange(false);
  };

  const formatLabels: Record<string, string> = {
    pdf: 'PDF',
    excel: 'Excel',
    word: 'Word',
  };

  // Limitar a 10 filas para el preview
  const previewData = data.slice(0, 10);
  const hasMoreData = data.length > 10;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>{t.stats.exportPreview}</DialogTitle>
          <DialogDescription>
            Revisa el contenido antes de descargar el archivo {formatLabels[exportFormat]}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[60vh] w-full rounded-md border">
          <div className="p-6 space-y-6">
            {/* Company Header */}
            <div className="border-b pb-4">
              <h2 className="text-2xl font-bold text-primary">
                {companyInfo.nombre_empresa}
              </h2>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-muted-foreground">
                {companyInfo.ruc && (
                  <p>
                    <span className="font-semibold">RUC:</span> {companyInfo.ruc}
                  </p>
                )}
                {companyInfo.telefono && (
                  <p>
                    <span className="font-semibold">Tel:</span> {companyInfo.telefono}
                  </p>
                )}
                {companyInfo.direccion && (
                  <p className="col-span-2">
                    <span className="font-semibold">Dirección:</span> {companyInfo.direccion}
                  </p>
                )}
                {companyInfo.email && (
                  <p className="col-span-2">
                    <span className="font-semibold">Email:</span> {companyInfo.email}
                  </p>
                )}
              </div>
            </div>

            {/* Report Info */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Reporte de {exportType}</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <p>
                  <span className="font-semibold">Fecha de generación:</span>{' '}
                  {format(new Date(), 'dd/MM/yyyy HH:mm')}
                </p>
                <p>
                  <span className="font-semibold">{t.stats.totalRecords}:</span> {data.length}
                </p>
                
                {/* Show applied filters */}
                {exportFilters && (exportFilters.startId || exportFilters.endId || exportFilters.startDate || exportFilters.endDate) && (
                  <>
                    {(exportFilters.startId || exportFilters.endId) && (
                      <p className="col-span-2">
                        <span className="font-semibold">{t.stats.idRange}:</span>{' '}
                        {exportFilters.startId || t.stats.none} - {exportFilters.endId || t.stats.none}
                      </p>
                    )}
                    {(exportFilters.startDate || exportFilters.endDate) && (
                      <p className="col-span-2">
                        <span className="font-semibold">{t.stats.dateRange}:</span>{' '}
                        {exportFilters.startDate ? format(exportFilters.startDate, 'dd/MM/yyyy', { locale: es }) : t.stats.none} - {exportFilters.endDate ? format(exportFilters.endDate, 'dd/MM/yyyy', { locale: es }) : t.stats.none}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Data Table Preview */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    {headers.map((header, index) => (
                      <th
                        key={index}
                        className="border border-border px-3 py-2 text-left text-sm font-semibold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewData.map((item, rowIndex) => {
                    const rowData = getRowData(item);
                    return (
                      <tr
                        key={rowIndex}
                        className={rowIndex % 2 === 0 ? 'bg-background' : 'bg-muted/30'}
                      >
                        {rowData.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="border border-border px-3 py-2 text-sm"
                          >
                            {cell || '-'}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {hasMoreData && (
                <div className="text-center py-4 text-sm text-muted-foreground">
                  ... y {data.length - 10} registros más
                </div>
              )}
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4 mr-2" />
            {t.common.cancel}
          </Button>
          <Button onClick={handleConfirm} disabled={isConfirming}>
            {isConfirming ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t.stats.generating}
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                {t.stats.download} {formatLabels[exportFormat]}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
