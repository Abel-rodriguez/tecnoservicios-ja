import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { usePaginatedAuditoria, useAuditoriaTables, useAuditoriaUsuarios, useAuditoriaStats } from '@/hooks/usePaginatedAuditoria';
import { PaginationControls } from '@/components/common/PaginationControls';
import { Download, FileSpreadsheet, FileText, Eye, Filter, X, History, TrendingUp, Activity, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { toast } from 'sonner';
import { useI18n } from '@/contexts/I18nContext';
import { supabase } from '@/integrations/supabase/client';
import { AuditExportDialog } from './AuditExportDialog';
import { useQueryClient } from '@tanstack/react-query';

type AuditoriaItem = {
  auditoria_id: number;
  usuario_id: number | null;
  tabla_afectada: string;
  accion: string;
  registro_id: number | null;
  valores_anteriores: any;
  valores_nuevos: any;
  fecha_accion: string;
  ip_usuario: unknown;
  user_agent: string | null;
  usuario?: {
    usuario_id: number;
    username: string;
    nombre: string;
    apellido: string;
    email: string;
  } | null;
};

const AuditPanelOptimized: React.FC = () => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [filters, setFilters] = useState({
    tabla: '',
    accion: '',
    usuarioId: undefined as number | undefined,
    fechaDesde: '',
    fechaHasta: ''
  });

  const { data: paginatedData, isLoading } = usePaginatedAuditoria(filters, currentPage);
  const { data: tables = [] } = useAuditoriaTables();
  const { data: usuarios = [] } = useAuditoriaUsuarios();
  const { data: stats } = useAuditoriaStats();

  const auditoria = (paginatedData?.data || []) as AuditoriaItem[];
  const totalItems = paginatedData?.count || 0;
  const totalPages = paginatedData?.totalPages || 1;

  const startIndex = (currentPage - 1) * 15 + 1;
  const endIndex = Math.min(currentPage * 15, totalItems);

  const acciones = ['INSERT', 'UPDATE', 'DELETE'];

  const handleClearFilters = () => {
    setFilters({
      tabla: '',
      accion: '',
      usuarioId: undefined,
      fechaDesde: '',
      fechaHasta: ''
    });
    setCurrentPage(1);
  };

  const hasActiveFilters = useMemo(() => {
    return filters.tabla || filters.accion || filters.usuarioId || filters.fechaDesde || filters.fechaHasta;
  }, [filters]);

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['auditoria-paginated'] });
    queryClient.invalidateQueries({ queryKey: ['auditoria_tables'] });
    queryClient.invalidateQueries({ queryKey: ['auditoria_usuarios'] });
    queryClient.invalidateQueries({ queryKey: ['auditoria_stats'] });
    toast.success(t.messages.success.dataRefreshed);
  };

  const fetchAllFilteredData = async () => {
    let query = supabase
      .from('auditoria')
      .select('*')
      .order('fecha_accion', { ascending: false });

    if (filters.tabla) {
      query = query.eq('tabla_afectada', filters.tabla);
    }
    if (filters.accion) {
      query = query.eq('accion', filters.accion);
    }
    if (filters.usuarioId) {
      query = query.eq('usuario_id', filters.usuarioId);
    }
    if (filters.fechaDesde) {
      query = query.gte('fecha_accion', filters.fechaDesde);
    }
    if (filters.fechaHasta) {
      query = query.lte('fecha_accion', filters.fechaHasta);
    }

    const { data, error } = await query;
    
    if (error) throw error;

    // Enrich with user information
    if (data && data.length > 0) {
      const usuarioIds = [...new Set(data.map(d => d.usuario_id).filter(Boolean))];
      
      if (usuarioIds.length > 0) {
        const { data: usuariosData } = await supabase
          .from('usuarios')
          .select('usuario_id, username, nombre, apellido, email')
          .in('usuario_id', usuarioIds);

        const enrichedData = data.map(item => ({
          ...item,
          usuario: usuariosData?.find(u => u.usuario_id === item.usuario_id) || null
        }));

        return enrichedData as AuditoriaItem[];
      }
    }
    
    return (data || []) as AuditoriaItem[];
  };

  const handleExport = async (
    format: 'pdf' | 'excel',
    scope: 'current' | 'all',
    columns: string[],
    startRecord?: number,
    endRecord?: number
  ) => {
    try {
      let dataToExport = scope === 'all' ? await fetchAllFilteredData() : auditoria;
      
      // Apply range filter if specified
      if (startRecord !== undefined || endRecord !== undefined) {
        const start = (startRecord || 1) - 1; // Convert to 0-based index
        const end = endRecord || dataToExport.length;
        dataToExport = dataToExport.slice(start, end);
      }
      
      if (format === 'pdf') {
        exportToPDF(dataToExport, columns);
      } else {
        exportToExcel(dataToExport, columns);
      }
    } catch (error) {
      console.error('Error exporting:', error);
      toast.error(t.settings.audit.exportError);
    }
  };

  const exportToPDF = (data: AuditoriaItem[], selectedColumns: string[]) => {
    try {
      const doc = new jsPDF('l', 'mm', 'a4');
      
      doc.setFontSize(18);
      doc.setTextColor(59, 130, 246);
      doc.text(t.settings.audit.title, 14, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      let yPos = 30;
      
      if (hasActiveFilters) {
        doc.text(t.settings.audit.filtersApplied + ':', 14, yPos);
        yPos += 6;
        if (filters.tabla) {
          doc.text(`${t.settings.audit.table}: ${filters.tabla}`, 14, yPos);
          yPos += 5;
        }
        if (filters.accion) {
          doc.text(`${t.settings.audit.action}: ${filters.accion}`, 14, yPos);
          yPos += 5;
        }
        if (filters.usuarioId) {
          const usuario = usuarios.find(u => u.usuario_id === filters.usuarioId);
          doc.text(`${t.settings.audit.user}: ${usuario?.username || 'N/A'}`, 14, yPos);
          yPos += 5;
        }
        if (filters.fechaDesde) {
          doc.text(`${t.settings.audit.dateFrom}: ${format(new Date(filters.fechaDesde), 'dd/MM/yyyy')}`, 14, yPos);
          yPos += 5;
        }
        if (filters.fechaHasta) {
          doc.text(`${t.settings.audit.dateTo}: ${format(new Date(filters.fechaHasta), 'dd/MM/yyyy')}`, 14, yPos);
          yPos += 5;
        }
        yPos += 5;
      }

      const columnMap: Record<string, { header: string; getValue: (item: AuditoriaItem) => string }> = {
        fecha_accion: { 
          header: t.settings.audit.dateTime, 
          getValue: (item) => format(new Date(item.fecha_accion || ''), 'dd/MM/yyyy HH:mm', { locale: es })
        },
        tabla_afectada: { header: t.settings.audit.table, getValue: (item) => item.tabla_afectada },
        accion: { header: t.settings.audit.action, getValue: (item) => item.accion },
        usuario: { header: t.settings.audit.user, getValue: (item) => item.usuario?.username || 'Sistema' },
        registro_id: { header: t.settings.audit.recordId, getValue: (item) => item.registro_id?.toString() || 'N/A' },
        ip_usuario: { header: t.settings.audit.ip, getValue: (item) => item.ip_usuario?.toString() || 'N/A' },
        user_agent: { header: t.settings.audit.userAgent, getValue: (item) => item.user_agent || 'N/A' },
      };

      const headers = selectedColumns.map(col => columnMap[col]?.header || col);
      const tableData = data.map(item => 
        selectedColumns.map(col => columnMap[col]?.getValue(item) || 'N/A')
      );

      autoTable(doc, {
        startY: yPos,
        head: [headers],
        body: tableData,
        styles: { fontSize: 7, cellPadding: 2 },
        headStyles: { fillColor: [59, 130, 246], fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [245, 247, 250] },
      });

      doc.save(`auditoria_${format(new Date(), 'yyyyMMdd_HHmmss')}.pdf`);
      toast.success(t.settings.audit.exportSuccess);
    } catch (error) {
      console.error('Error exporting PDF:', error);
      toast.error(t.settings.audit.exportError);
    }
  };

  const exportToExcel = (data: AuditoriaItem[], selectedColumns: string[]) => {
    try {
      const columnMap: Record<string, { header: string; getValue: (item: AuditoriaItem) => any }> = {
        fecha_accion: { 
          header: t.settings.audit.dateTime, 
          getValue: (item) => format(new Date(item.fecha_accion || ''), 'dd/MM/yyyy HH:mm', { locale: es })
        },
        tabla_afectada: { header: t.settings.audit.table, getValue: (item) => item.tabla_afectada },
        accion: { header: t.settings.audit.action, getValue: (item) => item.accion },
        usuario: { header: t.settings.audit.user, getValue: (item) => item.usuario?.username || 'Sistema' },
        registro_id: { header: t.settings.audit.recordId, getValue: (item) => item.registro_id || 'N/A' },
        ip_usuario: { header: t.settings.audit.ip, getValue: (item) => item.ip_usuario || 'N/A' },
        user_agent: { header: t.settings.audit.userAgent, getValue: (item) => item.user_agent || 'N/A' },
        valores_anteriores: { 
          header: t.settings.audit.previousValues, 
          getValue: (item) => JSON.stringify(item.valores_anteriores || {})
        },
        valores_nuevos: { 
          header: t.settings.audit.newValues, 
          getValue: (item) => JSON.stringify(item.valores_nuevos || {})
        },
      };

      const excelData = data.map(item => {
        const row: Record<string, any> = {};
        selectedColumns.forEach(col => {
          row[columnMap[col]?.header || col] = columnMap[col]?.getValue(item) || 'N/A';
        });
        return row;
      });

      const ws = XLSX.utils.json_to_sheet(excelData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Auditoría');

      const colWidths = selectedColumns.map(() => ({ wch: 20 }));
      ws['!cols'] = colWidths;

      XLSX.writeFile(wb, `auditoria_${format(new Date(), 'yyyyMMdd_HHmmss')}.xlsx`);
      toast.success(t.settings.audit.exportSuccess);
    } catch (error) {
      console.error('Error exporting Excel:', error);
      toast.error(t.settings.audit.exportError);
    }
  };

  const getAccionBadgeVariant = (accion: string) => {
    switch (accion) {
      case 'INSERT':
        return 'default';
      case 'UPDATE':
        return 'secondary';
      case 'DELETE':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium flex items-center gap-2">
                <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                <span className="truncate">{t.settings.audit.stats.total}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary">{stats.total.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-blue-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                <span className="truncate">{t.settings.audit.stats.today}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-500">{stats.today.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-green-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-400">
                <span className="truncate">{t.settings.audit.stats.inserts}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-600 dark:text-green-400">{stats.inserts.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-blue-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400">
                <span className="truncate">{t.settings.audit.stats.updates}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.updates.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="border-red-500/20 bg-gradient-to-br from-red-500/5 to-red-500/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-red-700 dark:text-red-400">
                <span className="truncate">{t.settings.audit.stats.deletes}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-red-600 dark:text-red-400">{stats.deletes.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Card */}
      <Card className="border-primary/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <History className="w-6 h-6 text-primary" />
              <div>
                <CardTitle className="text-2xl">{t.settings.audit.title}</CardTitle>
                <CardDescription className="mt-1">
                  {t.settings.audit.description}
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={handleRefresh}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              {t.settings.audit.refreshData}
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          {/* Filters */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Filter className="w-4 h-4" />
              {t.settings.audit.filters}
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label>{t.settings.audit.table}</Label>
                <Select
                  value={filters.tabla || "__all"}
                  onValueChange={(value) => {
                    setFilters((prev) => ({ ...prev, tabla: value === "__all" ? "" : value }));
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t.settings.audit.allTables} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__all">{t.settings.audit.allTables}</SelectItem>
                    {tables.map((table) => (
                      <SelectItem key={table} value={table}>
                        {table}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t.settings.audit.action}</Label>
                <Select
                  value={filters.accion || "__all"}
                  onValueChange={(value) => {
                    setFilters((prev) => ({ ...prev, accion: value === "__all" ? "" : value }));
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t.settings.audit.allActions} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__all">{t.settings.audit.allActions}</SelectItem>
                    {acciones.map((accion) => (
                      <SelectItem key={accion} value={accion}>
                        {t.settings.audit.actions[accion as keyof typeof t.settings.audit.actions]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t.settings.audit.user}</Label>
                <Select
                  value={filters.usuarioId ? filters.usuarioId.toString() : "__all"}
                  onValueChange={(value) => {
                    setFilters((prev) => ({
                      ...prev,
                      usuarioId: value === "__all" ? undefined : parseInt(value),
                    }));
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={t.settings.audit.allUsers} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__all">{t.settings.audit.allUsers}</SelectItem>
                    {usuarios.map((usuario) => (
                      <SelectItem key={usuario.usuario_id} value={usuario.usuario_id.toString()}>
                        {usuario.username} - {usuario.nombre} {usuario.apellido}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t.settings.audit.dateFrom}</Label>
                <Input
                  type="date"
                  value={filters.fechaDesde}
                  onChange={(e) => {
                    setFilters(prev => ({ ...prev, fechaDesde: e.target.value }));
                    setCurrentPage(1);
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label>{t.settings.audit.dateTo}</Label>
                <Input
                  type="date"
                  value={filters.fechaHasta}
                  onChange={(e) => {
                    setFilters(prev => ({ ...prev, fechaHasta: e.target.value }));
                    setCurrentPage(1);
                  }}
                />
              </div>

              <div className="flex items-end">
                {hasActiveFilters && (
                  <Button
                    variant="outline"
                    onClick={handleClearFilters}
                    className="w-full"
                  >
                    <X className="w-4 h-4 mr-2" />
                    {t.settings.audit.clear}
                  </Button>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Export button */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant="outline"
              onClick={() => setExportDialogOpen(true)}
              disabled={auditoria.length === 0 || isLoading}
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              {t.settings.audit.export}
            </Button>
          </div>

          <AuditExportDialog
            open={exportDialogOpen}
            onOpenChange={setExportDialogOpen}
            onExport={handleExport}
            currentPageItems={auditoria.length}
            totalFilteredItems={totalItems}
          />

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <ScrollArea className="h-[500px]">
              <Table>
                <TableHeader className="bg-muted/50 sticky top-0 z-10">
                  <TableRow>
                    <TableHead className="font-semibold">{t.settings.audit.dateTime}</TableHead>
                    <TableHead className="font-semibold">{t.settings.audit.table}</TableHead>
                    <TableHead className="font-semibold">{t.settings.audit.action}</TableHead>
                    <TableHead className="font-semibold">{t.settings.audit.user}</TableHead>
                    <TableHead className="font-semibold">{t.settings.audit.recordId}</TableHead>
                    <TableHead className="font-semibold">{t.settings.audit.ip}</TableHead>
                    <TableHead className="font-semibold text-center">{t.common.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        <div className="flex flex-col items-center justify-center gap-3">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                          <p className="text-muted-foreground">{t.settings.audit.loading}</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : auditoria.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <History className="w-12 h-12 text-muted-foreground/50" />
                          <p className="text-muted-foreground">{t.settings.audit.noRecords}</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    auditoria.map((item) => (
                      <TableRow key={item.auditoria_id} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="whitespace-nowrap font-mono text-sm">
                          {format(new Date(item.fecha_accion || ''), 'dd/MM/yyyy HH:mm', { locale: es })}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-mono">
                            {item.tabla_afectada}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getAccionBadgeVariant(item.accion)}>
                            {t.settings.audit.actions[item.accion as keyof typeof t.settings.audit.actions] || item.accion}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {item.usuario ? (
                            <div className="text-sm">
                              <div className="font-medium">{item.usuario.username}</div>
                              <div className="text-muted-foreground text-xs">
                                {item.usuario.nombre} {item.usuario.apellido}
                              </div>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">Sistema</span>
                          )}
                        </TableCell>
                        <TableCell className="font-mono text-sm">{item.registro_id || 'N/A'}</TableCell>
                        <TableCell className="text-xs text-muted-foreground font-mono">
                          {item.ip_usuario ? String(item.ip_usuario) : 'N/A'}
                        </TableCell>
                        <TableCell className="text-center">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="gap-2">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl max-h-[80vh]">
                              <DialogHeader>
                                <DialogTitle className="flex items-center gap-2">
                                  <History className="w-5 h-5 text-primary" />
                                  {t.settings.audit.auditDetails}
                                </DialogTitle>
                                <DialogDescription>
                                  {t.settings.audit.completeInfo}
                                </DialogDescription>
                              </DialogHeader>
                              <ScrollArea className="max-h-[60vh] pr-4">
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.table}</Label>
                                      <p className="font-medium mt-1">
                                        <Badge variant="outline" className="font-mono">{item.tabla_afectada}</Badge>
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.action}</Label>
                                      <p className="font-medium mt-1">
                                        <Badge variant={getAccionBadgeVariant(item.accion)}>
                                          {t.settings.audit.actions[item.accion as keyof typeof t.settings.audit.actions] || item.accion}
                                        </Badge>
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.user}</Label>
                                      <p className="font-medium mt-1">
                                        {item.usuario?.username || 'Sistema'}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-muted-foreground">{t.common.date}</Label>
                                      <p className="font-medium mt-1 font-mono text-sm">
                                        {format(new Date(item.fecha_accion || ''), 'dd/MM/yyyy HH:mm:ss', { locale: es })}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.ip}</Label>
                                      <p className="font-mono text-sm mt-1">{item.ip_usuario ? String(item.ip_usuario) : 'N/A'}</p>
                                    </div>
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.recordId}</Label>
                                      <p className="font-medium mt-1 font-mono">{item.registro_id || 'N/A'}</p>
                                    </div>
                                  </div>

                                  {item.user_agent && (
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.userAgent}</Label>
                                      <p className="text-sm font-mono break-all mt-1 p-2 bg-muted rounded-md">{item.user_agent}</p>
                                    </div>
                                  )}

                                  {item.valores_anteriores && (
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.previousValues}</Label>
                                      <pre className="mt-2 p-4 bg-muted rounded-lg text-xs overflow-auto max-h-[200px] border">
                                        {JSON.stringify(item.valores_anteriores, null, 2)}
                                      </pre>
                                    </div>
                                  )}

                                  {item.valores_nuevos && (
                                    <div>
                                      <Label className="text-muted-foreground">{t.settings.audit.newValues}</Label>
                                      <pre className="mt-2 p-4 bg-muted rounded-lg text-xs overflow-auto max-h-[200px] border">
                                        {JSON.stringify(item.valores_nuevos, null, 2)}
                                      </pre>
                                    </div>
                                  )}
                                </div>
                              </ScrollArea>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </ScrollArea>
          </div>

          {auditoria.length > 0 && (
            <div className="text-sm text-center text-muted-foreground pt-2">
              {t.settings.audit.showing} <span className="font-semibold text-foreground">{auditoria.length}</span> {t.settings.audit.records}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && !isLoading && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          hasNextPage={currentPage < totalPages}
          hasPreviousPage={currentPage > 1}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={totalItems}
        />
      )}
    </div>
  );
};

export default AuditPanelOptimized;
