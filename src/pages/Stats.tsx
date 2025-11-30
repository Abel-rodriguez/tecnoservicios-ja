
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { Calendar as CalendarIcon, ChevronDown, FileBarChart, Filter, User, Wrench, Download, FileText, FileSpreadsheet, File as FileIcon, CheckCircle, TrendingUp } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  useClientes,
  useReparacionesCompletas
} from '@/hooks/useSimplifiedApi';
import { useTicketsSupabase } from '@/hooks/useTicketsSupabase';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useI18n } from '@/contexts/I18nContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobileStatsView } from '@/components/mobile/MobileStatsView';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, AlignmentType, WidthType } from 'docx';
import { ExportPreviewDialog } from '@/components/stats/ExportPreviewDialog';
import { useStatsData, useClientStats } from '@/hooks/useStatsData';
import { ClientStatsCharts } from '@/components/stats/ClientStatsCharts';
import { BusinessTrendsChart } from '@/components/stats/BusinessTrendsChart';

type ExportType = 'tickets' | 'repairs' | 'deliveries' | 'clients' | 'ticketsByUser' | 'repairsByUser' | 'deliveriesByUser';
type ExportFormat = 'pdf' | 'excel' | 'word';

const Stats: React.FC = () => {
  const { t } = useI18n();
  const isMobile = useIsMobile();
  const [timeRange, setTimeRange] = useState(t.common.thisMonth);
  const [activeSection, setActiveSection] = useState<'filters' | 'export' | 'userReports' | null>(null);
  
  // Advanced filters state (pending application)
  const [tempSelectedMonth, setTempSelectedMonth] = useState<string>('current');
  const [tempCustomStartDate, setTempCustomStartDate] = useState<Date | undefined>(undefined);
  const [tempCustomEndDate, setTempCustomEndDate] = useState<Date | undefined>(undefined);
  const [tempSelectedUser, setTempSelectedUser] = useState<string>('all');
  
  // Applied filters state - Show all data by default
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [customStartDate, setCustomStartDate] = useState<Date | undefined>(undefined);
  const [customEndDate, setCustomEndDate] = useState<Date | undefined>(undefined);
  const [selectedUser, setSelectedUser] = useState<string>('all');
  
  // Export state
  const [selectedExportType, setSelectedExportType] = useState<ExportType>('tickets');
  const [selectedExportFormat, setSelectedExportFormat] = useState<ExportFormat>('pdf');
  const [isExporting, setIsExporting] = useState(false);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  
  // Export filters
  const [exportStartId, setExportStartId] = useState<string>('');
  const [exportEndId, setExportEndId] = useState<string>('');
  const [exportStartDate, setExportStartDate] = useState<Date | undefined>(undefined);
  const [exportEndDate, setExportEndDate] = useState<Date | undefined>(undefined);
  
  // User Reports state
  const [userReportType, setUserReportType] = useState<ExportType>('ticketsByUser');
  const [userReportFormat, setUserReportFormat] = useState<ExportFormat>('pdf');
  const [userReportUser, setUserReportUser] = useState<string>('all');
  const [userReportStartDate, setUserReportStartDate] = useState<Date | undefined>(undefined);
  const [userReportEndDate, setUserReportEndDate] = useState<Date | undefined>(undefined);
  
  // Fetch users for filter
  const { data: users = [] } = useQuery({
    queryKey: ['profiles'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('usuario_id, nombre, apellido, username')
        .eq('activo', true)
        .order('nombre', { ascending: true });
      
      if (error) throw error;
      return data || [];
    }
  });

  // Fetch company info for exports
  const { data: companyInfo } = useQuery({
    queryKey: ['company-info'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('configuracion_sistema')
        .select('nombre_empresa, ruc, direccion, telefono, email')
        .single();
      
      if (error) throw error;
      return data || {
        nombre_empresa: 'Tecnoservicios J.A.',
        ruc: '',
        direccion: '',
        telefono: '',
        email: ''
      };
    }
  });

  // Generate month options for the last 12 months
  const monthOptions = useMemo(() => {
    const options = [
      { value: 'all', label: 'Todos los datos' },
      { value: 'current', label: t.stats.currentMonth },
      { value: 'custom', label: 'Período Personalizado' }
    ];
    for (let i = 0; i < 12; i++) {
      const date = subMonths(new Date(), i);
      options.push({
        value: format(date, 'yyyy-MM'),
        label: format(date, 'MMMM yyyy', { locale: es })
      });
    }
    return options;
  }, [t]);

  // Calculate date range based on selection
  const dateRange = useMemo(() => {
    if (customStartDate && customEndDate) {
      return {
        start: customStartDate.toISOString(),
        end: customEndDate.toISOString()
      };
    }
    if (selectedMonth === 'all') {
      // Show all data without date filtering
      return {
        start: new Date('2020-01-01').toISOString(),
        end: new Date('2099-12-31').toISOString()
      };
    }
    if (selectedMonth === 'current' || selectedMonth === 'custom') {
      return {
        start: startOfMonth(new Date()).toISOString(),
        end: endOfMonth(new Date()).toISOString()
      };
    }
    const [year, month] = selectedMonth.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, 1);
    return {
      start: startOfMonth(date).toISOString(),
      end: endOfMonth(date).toISOString()
    };
  }, [selectedMonth, customStartDate, customEndDate]);

  // Fetch real data with optimized hook that loads ALL data without limits
  const { data: statsData, isLoading: statsLoading } = useStatsData();
  const { data: clientStats, isLoading: clientStatsLoading } = useClientStats();
  
  // For backward compatibility with existing code
  const clientes = statsData?.clientes || [];
  const reparaciones = statsData?.reparaciones || [];
  const tickets = statsData?.tickets || [];
  const entregas = statsData?.entregas || [];
  const clientesLoading = statsLoading;
  const reparacionesLoading = statsLoading;
  const ticketsLoading = statsLoading;

  // Fetch filtered statistics
  const { data: ticketsStats } = useQuery({
    queryKey: ['tickets-stats', dateRange, selectedUser],
    queryFn: async () => {
      let query = supabase
        .from('ticket' as any)
        .select('tic_id, tic_fecha')
        .gte('tic_fecha', dateRange.start)
        .lte('tic_fecha', dateRange.end);

      const { data, error } = await query;
      if (error) {
        console.error('Error fetching tickets:', error);
        return { total: 0 };
      }

      return { total: data?.length || 0 };
    }
  });

  // Calculate date range for user reports
  const userReportDateRange = useMemo(() => {
    if (userReportStartDate && userReportEndDate) {
      return {
        start: userReportStartDate.toISOString(),
        end: userReportEndDate.toISOString()
      };
    }
    return dateRange; // Fallback to main date range
  }, [userReportStartDate, userReportEndDate, dateRange]);

  // Fetch export data
  const { data: exportData, isLoading: exportDataLoading } = useQuery({
    queryKey: ['export-data', selectedExportType, dateRange, selectedUser, userReportType, userReportDateRange, userReportUser, exportStartId, exportEndId, exportStartDate, exportEndDate],
    queryFn: async () => {
      // Determine which settings to use based on active section
      const isUserReport = activeSection === 'userReports';
      const exportType = isUserReport ? userReportType : selectedExportType;
      const targetDateRange = isUserReport ? userReportDateRange : dateRange;
      const targetUser = isUserReport ? userReportUser : selectedUser;
      
      let query: any;
      switch (exportType) {
        case 'tickets':
          query = supabase
            .from('ticket' as any)
            .select(`
              tic_id,
              tic_fecha,
              tic_note,
              creado_por,
              cliente!ticket_cliente_id_fkey(cli_nombre, cli_cedula, cli_telefono),
              reparacion!ticket_rep_id_fkey(rep_falla_ec, rep_fecha_inicio)
            `)
            .order('tic_id', { ascending: true });
          
          // Apply date filters
          if (exportStartDate) {
            query = query.gte('tic_fecha', exportStartDate.toISOString());
          } else {
            query = query.gte('tic_fecha', targetDateRange.start);
          }
          
          if (exportEndDate) {
            query = query.lte('tic_fecha', exportEndDate.toISOString());
          } else {
            query = query.lte('tic_fecha', targetDateRange.end);
          }
          
          // Apply ID range filters
          if (exportStartId && exportStartId.trim() !== '') {
            query = query.gte('tic_id', parseInt(exportStartId));
          }
          if (exportEndId && exportEndId.trim() !== '') {
            query = query.lte('tic_id', parseInt(exportEndId));
          }
          break;
        case 'ticketsByUser':
          query = supabase
            .from('ticket' as any)
            .select(`
              tic_id,
              tic_fecha,
              tic_note,
              creado_por,
              cliente!ticket_cliente_id_fkey(cli_nombre, cli_cedula, cli_telefono),
              reparacion!ticket_rep_id_fkey(rep_falla_ec, rep_fecha_inicio)
            `)
            .order('tic_id', { ascending: true });
          
          // Apply date filters
          if (exportStartDate) {
            query = query.gte('tic_fecha', exportStartDate.toISOString());
          } else {
            query = query.gte('tic_fecha', targetDateRange.start);
          }
          
          if (exportEndDate) {
            query = query.lte('tic_fecha', exportEndDate.toISOString());
          } else {
            query = query.lte('tic_fecha', targetDateRange.end);
          }
          
          // Apply ID range filters
          if (exportStartId && exportStartId.trim() !== '') {
            query = query.gte('tic_id', parseInt(exportStartId));
          }
          if (exportEndId && exportEndId.trim() !== '') {
            query = query.lte('tic_id', parseInt(exportEndId));
          }
          break;
        case 'repairs':
          query = supabase
            .from('vista_reparaciones_completas' as any)
            .select('*')
            .order('rep_id', { ascending: true });
          
          if (exportStartDate) {
            query = query.gte('rep_fecha_inicio', exportStartDate.toISOString());
          } else {
            query = query.gte('rep_fecha_inicio', targetDateRange.start);
          }
          
          if (exportEndDate) {
            query = query.lte('rep_fecha_inicio', exportEndDate.toISOString());
          } else {
            query = query.lte('rep_fecha_inicio', targetDateRange.end);
          }
          
          if (exportStartId && exportStartId.trim() !== '') {
            query = query.gte('rep_id', parseInt(exportStartId));
          }
          if (exportEndId && exportEndId.trim() !== '') {
            query = query.lte('rep_id', parseInt(exportEndId));
          }
          break;
        case 'repairsByUser':
          query = supabase
            .from('reparacion_detalle' as any)
            .select('*, reparacion!inner(rep_fecha_inicio), ticket!inner(cliente!inner(cli_nombre))')
            .gte('created_at', targetDateRange.start)
            .lte('created_at', targetDateRange.end);
          break;
        case 'deliveries':
          query = supabase
            .from('entregas' as any)
            .select('*, ticket!inner(cliente!inner(cli_nombre))')
            .order('entrega_id', { ascending: true });
          
          if (exportStartDate) {
            query = query.gte('fecha_entrega', exportStartDate.toISOString());
          } else {
            query = query.gte('fecha_entrega', targetDateRange.start);
          }
          
          if (exportEndDate) {
            query = query.lte('fecha_entrega', exportEndDate.toISOString());
          } else {
            query = query.lte('fecha_entrega', targetDateRange.end);
          }
          
          if (exportStartId && exportStartId.trim() !== '') {
            query = query.gte('entrega_id', parseInt(exportStartId));
          }
          if (exportEndId && exportEndId.trim() !== '') {
            query = query.lte('entrega_id', parseInt(exportEndId));
          }
          
          if (targetUser !== 'all') {
            query = query.eq('entregado_por', parseInt(targetUser));
          }
          break;
        case 'deliveriesByUser':
          query = supabase
            .from('entregas' as any)
            .select('*, ticket!inner(cliente!inner(cli_nombre))')
            .order('entrega_id', { ascending: true });
          
          if (exportStartDate) {
            query = query.gte('fecha_entrega', exportStartDate.toISOString());
          } else {
            query = query.gte('fecha_entrega', targetDateRange.start);
          }
          
          if (exportEndDate) {
            query = query.lte('fecha_entrega', exportEndDate.toISOString());
          } else {
            query = query.lte('fecha_entrega', targetDateRange.end);
          }
          
          if (exportStartId && exportStartId.trim() !== '') {
            query = query.gte('entrega_id', parseInt(exportStartId));
          }
          if (exportEndId && exportEndId.trim() !== '') {
            query = query.lte('entrega_id', parseInt(exportEndId));
          }
          
          if (targetUser !== 'all') {
            query = query.eq('entregado_por', parseInt(targetUser));
          }
          break;
        case 'clients':
          query = supabase
            .from('cliente' as any)
            .select('*')
            .order('cliente_id', { ascending: true });
          
          if (exportStartDate) {
            query = query.gte('cli_fecha_registro', exportStartDate.toISOString());
          } else {
            query = query.gte('cli_fecha_registro', targetDateRange.start);
          }
          
          if (exportEndDate) {
            query = query.lte('cli_fecha_registro', exportEndDate.toISOString());
          } else {
            query = query.lte('cli_fecha_registro', targetDateRange.end);
          }
          
          if (exportStartId && exportStartId.trim() !== '') {
            query = query.gte('cliente_id', parseInt(exportStartId));
          }
          if (exportEndId && exportEndId.trim() !== '') {
            query = query.lte('cliente_id', parseInt(exportEndId));
          }
          break;
        default:
          return [];
      }
      
      const { data, error } = await query;
      if (error) {
        console.error('Error fetching export data:', error);
        return [];
      }
      
      // If tickets, fetch electrodomesticos separately to avoid join issues
      if ((exportType === 'tickets' || exportType === 'ticketsByUser') && data && data.length > 0) {
        const ticketIds = data.map((t: any) => t.tic_id);
        const { data: ticketElectros, error: electrosError } = await supabase
          .from('ticket_electrodomestico')
          .select(`
            ticket_id,
            electrodomesticos!ticket_electrodomestico_elec_id_fkey(
              elec_nombre_obj,
              modelo,
              elec_ubicacion
            )
          `)
          .in('ticket_id', ticketIds);
        
        if (!electrosError && ticketElectros) {
          // Attach electrodomesticos to tickets
          return data.map((ticket: any) => ({
            ...ticket,
            electrodomesticos: ticketElectros
              .filter((te: any) => te.ticket_id === ticket.tic_id)
              .map((te: any) => te.electrodomesticos)
          }));
        }
      }
      
      return data || [];
    }
  });

  const isLoading = clientesLoading || reparacionesLoading || ticketsLoading;

  // Filter reparaciones based on applied filters
  const filteredReparaciones = useMemo(() => {
    if (!reparaciones.length) return [];

    return reparaciones.filter((rep: any) => {
      // Filter by date range
      const repDate = new Date(rep.rep_fecha_inicio);
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      
      if (repDate < startDate || repDate > endDate) {
        return false;
      }

      return true;
    });
  }, [reparaciones, dateRange, selectedUser]);

  // Filter clientes based on applied filters
  const filteredClientes = useMemo(() => {
    if (!clientes.length) return [];

    return clientes.filter((cliente: any) => {
      // Filter by date range
      const clientDate = new Date(cliente.cli_fecha_registro);
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      
      if (clientDate < startDate || clientDate > endDate) {
        return false;
      }

      return true;
    });
  }, [clientes, dateRange, selectedUser]);

  // Process data for charts using filtered data
  const chartData = useMemo(() => {
    if (isLoading || !filteredReparaciones.length) return null;

    // Monthly repairs data
    const monthlyData = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (6 - i));
      const monthName = date.toLocaleDateString('es', { month: 'short' });
      
      const monthRepairs = filteredReparaciones.filter((rep: any) => {
        const repDate = new Date(rep.rep_fecha_inicio);
        return repDate.getMonth() === date.getMonth() && repDate.getFullYear() === date.getFullYear();
      });

      return {
        name: monthName,
        reparaciones: monthRepairs.length,
        completadas: monthRepairs.filter((rep: any) => rep.rep_fecha_fin).length,
        canceladas: Math.floor(monthRepairs.length * 0.1)
      };
    });

    // Equipment type distribution
    const equipmentTypes = filteredReparaciones.reduce((acc: any, rep: any) => {
      const type = rep.elec_nombre_obj || t.common.notSpecified;
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});

    const equipmentData = Object.entries(equipmentTypes)
      .map(([name, value]: [string, any]) => ({ name, value }))
      .slice(0, 5);

    // Weekly activity
    const weeklyData = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      const dayName = date.toLocaleDateString('es', { weekday: 'short' });
      
      const dayRepairs = filteredReparaciones.filter((rep: any) => {
        const repDate = new Date(rep.rep_fecha_inicio);
        return repDate.toDateString() === date.toDateString();
      });

      return {
        name: dayName,
        reparaciones: dayRepairs.length,
        completadas: dayRepairs.filter((rep: any) => rep.rep_fecha_fin).length
      };
    });

    // Monthly client registrations
    const monthlyClients = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (6 - i));
      const monthName = date.toLocaleDateString('es', { month: 'short' });
      
      const monthClients = filteredClientes.filter((cli: any) => {
        const cliDate = new Date(cli.cli_fecha_registro);
        return cliDate.getMonth() === date.getMonth() && cliDate.getFullYear() === date.getFullYear();
      });

      return {
        name: monthName,
        clientes: monthClients.length
      };
    });

    // Top clients by service frequency
    const clientServiceCount: Record<string, { name: string; count: number }> = {};
    filteredReparaciones.forEach((rep: any) => {
      const clientName = rep.cli_nombre;
      if (clientName) {
        if (!clientServiceCount[clientName]) {
          clientServiceCount[clientName] = { name: clientName, count: 0 };
        }
        clientServiceCount[clientName].count++;
      }
    });

    const topClients = Object.values(clientServiceCount)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .map(c => ({ name: c.name, servicios: c.count }));

    return {
      monthlyData,
      equipmentData,
      weeklyData,
      monthlyClients,
      topClients
    };
  }, [filteredReparaciones, filteredClientes, isLoading, t]);

  // Calculate summary statistics using filtered data
  const summaryStats = useMemo(() => {
    if (isLoading) return null;

    const totalRepairs = filteredReparaciones.length;
    const completedRepairs = filteredReparaciones.filter((rep: any) => rep.rep_fecha_fin).length;
    const totalClients = filteredClientes.length;
    const completionRate = totalRepairs > 0 ? ((completedRepairs / totalRepairs) * 100).toFixed(1) : '0';

    // Calculate monthly growth
    const thisMonth = new Date().getMonth();
    const lastMonth = thisMonth - 1;
    
    const thisMonthRepairs = filteredReparaciones.filter((rep: any) => 
      new Date(rep.rep_fecha_inicio).getMonth() === thisMonth
    ).length;
    
    const lastMonthRepairs = filteredReparaciones.filter((rep: any) => 
      new Date(rep.rep_fecha_inicio).getMonth() === lastMonth
    ).length;

    const monthlyGrowth = lastMonthRepairs > 0 
      ? (((thisMonthRepairs - lastMonthRepairs) / lastMonthRepairs) * 100).toFixed(1)
      : '0';

    return {
      totalRepairs,
      totalRevenue: completedRepairs * 150, // Estimated revenue
      totalClients,
      completionRate,
      monthlyGrowth
    };
  }, [filteredReparaciones, filteredClientes, isLoading]);

  // Export helper functions
  const getTypeLabel = (type: ExportType): string => {
    const labels: Record<ExportType, string> = {
      tickets: 'Tickets',
      repairs: 'Reparaciones',
      deliveries: 'Entregas',
      clients: 'Clientes',
      ticketsByUser: 'Tickets por Usuario',
      repairsByUser: 'Reparaciones por Usuario',
      deliveriesByUser: 'Entregas por Usuario'
    };
    return labels[type];
  };

  const getTableHeaders = (type: ExportType): string[] => {
    switch (type) {
      case 'tickets':
        return ['ID', 'Fecha', 'Cliente', 'Cédula', 'Teléfono', 'Electrodomésticos', 'Falla', 'Ubicación', 'Creado Por', 'Notas'];
      case 'ticketsByUser':
        return ['ID', 'Fecha', 'Cliente', 'Cédula', 'Electrodomésticos', 'Falla', 'Usuario', 'Notas'];
      case 'repairs':
        return ['ID', 'Cliente', 'Electrodoméstico', 'Modelo', 'Falla', 'Fecha Inicio', 'Estado'];
      case 'repairsByUser':
        return ['ID Detalle', 'Cliente', 'Fecha', 'Usuario', 'Falla', 'Costo'];
      case 'deliveries':
        return ['ID', 'Cliente', 'Fecha Entrega', 'Entregado Por', 'Monto Pagado', 'Notas'];
      case 'deliveriesByUser':
        return ['ID', 'Cliente', 'Fecha Entrega', 'Usuario', 'Monto Pagado', 'Notas'];
      case 'clients':
        return ['ID', 'Nombre', 'Cédula', 'Teléfono', 'Teléfono 2', 'Creado Por', 'Fecha Registro'];
      default:
        return [];
    }
  };

  const getTableRow = (item: any, type: ExportType): any[] => {
    try {
      switch (type) {
        case 'tickets':
          const electrodomesticos = item.electrodomesticos
            ?.map((e: any) => e?.elec_nombre_obj)
            .filter(Boolean)
            .join(', ') || '-';
          const ubicacion = item.electrodomesticos?.[0]?.elec_ubicacion || '-';
          
          return [
            item.tic_id || '',
            item.tic_fecha ? format(new Date(item.tic_fecha), 'dd/MM/yyyy') : '',
            item.cliente?.cli_nombre || '-',
            item.cliente?.cli_cedula || '-',
            item.cliente?.cli_telefono || '-',
            electrodomesticos,
            item.reparacion?.rep_falla_ec || '-',
            ubicacion,
            item.creado_por || '-',
            item.tic_note || ''
          ];
        case 'ticketsByUser':
          const electrodomesticosUser = item.electrodomesticos
            ?.map((e: any) => e?.elec_nombre_obj)
            .filter(Boolean)
            .join(', ') || '-';
            
          return [
            item.tic_id || '',
            item.tic_fecha ? format(new Date(item.tic_fecha), 'dd/MM/yyyy') : '',
            item.cliente?.cli_nombre || '-',
            item.cliente?.cli_cedula || '-',
            electrodomesticosUser,
            item.reparacion?.rep_falla_ec || '-',
            item.creado_por || '-',
            item.tic_note || ''
          ];
        case 'repairs':
          return [
            item.rep_id || '',
            item.cli_nombre || '',
            item.elec_nombre_obj || '',
            item.modelo || '',
            item.rep_falla_ec || '',
            item.rep_fecha_inicio ? format(new Date(item.rep_fecha_inicio), 'dd/MM/yyyy') : '',
            item.estado_actual || 'Pendiente'
          ];
        case 'repairsByUser':
          return [
            item.detalle_id || '',
            item.ticket?.cliente?.cli_nombre || '',
            item.created_at ? format(new Date(item.created_at), 'dd/MM/yyyy') : '',
            item.creado_por || '-',
            item.falla_reparada || '',
            `$${item.costo_reparacion || 0}`
          ];
        case 'deliveries':
          return [
            item.entrega_id || '',
            item.ticket?.cliente?.cli_nombre || '',
            item.fecha_entrega ? format(new Date(item.fecha_entrega), 'dd/MM/yyyy') : '',
            item.entregado_por || '-',
            `$${item.monto_pagado || 0}`,
            item.notas || ''
          ];
        case 'deliveriesByUser':
          return [
            item.entrega_id || '',
            item.ticket?.cliente?.cli_nombre || '',
            item.fecha_entrega ? format(new Date(item.fecha_entrega), 'dd/MM/yyyy') : '',
            item.entregado_por || '-',
            `$${item.monto_pagado || 0}`,
            item.notas || ''
          ];
        case 'clients':
          return [
            item.cliente_id || '',
            item.cli_nombre || '',
            item.cli_cedula || '',
            item.cli_telefono || '',
            item.cli_telefono2 || '',
            item.creado_por || '-',
            item.cli_fecha_registro ? format(new Date(item.cli_fecha_registro), 'dd/MM/yyyy') : ''
          ];
        default:
          return [];
      }
    } catch (error) {
      console.error('Error formatting row:', error, item);
      return [];
    }
  };

  const exportToPDF = async () => {
    if (!exportData || exportData.length === 0) {
      toast.error(t.stats.noDataToExport);
      return;
    }

    const exportType = activeSection === 'userReports' ? userReportType : selectedExportType;
    const targetUser = activeSection === 'userReports' ? userReportUser : selectedUser;

    // Use landscape for tickets to fit more columns
    const isLandscape = exportType === 'tickets' || exportType === 'ticketsByUser';
    const doc = new jsPDF({
      orientation: isLandscape ? 'landscape' : 'portrait',
      unit: 'mm',
      format: 'a4'
    });
    
    let yPos = 15;
    
    // Company Header
    if (companyInfo) {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text(companyInfo.nombre_empresa, 14, yPos);
      yPos += 7;
      
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      if (companyInfo.ruc) {
        doc.text(`RUC: ${companyInfo.ruc}`, 14, yPos);
        yPos += 4;
      }
      if (companyInfo.direccion) {
        doc.text(`Dirección: ${companyInfo.direccion}`, 14, yPos);
        yPos += 4;
      }
      if (companyInfo.telefono || companyInfo.email) {
        const contactInfo = [
          companyInfo.telefono && `Tel: ${companyInfo.telefono}`,
          companyInfo.email && `Email: ${companyInfo.email}`
        ].filter(Boolean).join(' | ');
        doc.text(contactInfo, 14, yPos);
        yPos += 6;
      }
      
      // Separator line
      doc.setDrawColor(139, 92, 246);
      doc.setLineWidth(0.5);
      doc.line(14, yPos, doc.internal.pageSize.width - 14, yPos);
      yPos += 6;
    }
    
    // Report Title
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Reporte de ${getTypeLabel(exportType)}`, 14, yPos);
    yPos += 6;
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generado: ${format(new Date(), 'dd/MM/yyyy HH:mm')}`, 14, yPos);
    yPos += 4;
    doc.text(`Total de registros: ${exportData.length}`, 14, yPos);
    yPos += 4;
    
    if (targetUser !== 'all') {
      const user = users.find(u => u.usuario_id.toString() === targetUser);
      doc.text(`Usuario: ${user?.nombre} ${user?.apellido}`, 14, yPos);
      yPos += 4;
    }
    
    yPos += 2;

    const headers = getTableHeaders(exportType);
    const rows = exportData.map(item => getTableRow(item, exportType));

    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: yPos,
      styles: { 
        fontSize: isLandscape ? 7 : 8,
        cellPadding: 2,
      },
      headStyles: { 
        fillColor: [139, 92, 246],
        fontStyle: 'bold',
        fontSize: isLandscape ? 8 : 9,
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245]
      },
      margin: { left: 14, right: 14 }
    });

    const pdfExportType = activeSection === 'userReports' ? userReportType : selectedExportType;
    doc.save(`${pdfExportType}-${format(new Date(), 'yyyy-MM-dd')}.pdf`);
    toast.success(t.stats.pdfExportedSuccessfully);
  };

  const exportToExcel = async () => {
    if (!exportData || exportData.length === 0) {
      toast.error(t.stats.noDataToExport);
      return;
    }

    const excelExportType = activeSection === 'userReports' ? userReportType : selectedExportType;
    const headers = getTableHeaders(excelExportType);
    const rows = exportData.map(item => getTableRow(item, excelExportType));

    // Company header rows
    const companyRows: any[][] = [];
    if (companyInfo) {
      companyRows.push([companyInfo.nombre_empresa]);
      if (companyInfo.ruc) companyRows.push([`RUC: ${companyInfo.ruc}`]);
      if (companyInfo.direccion) companyRows.push([`Dirección: ${companyInfo.direccion}`]);
      if (companyInfo.telefono) companyRows.push([`Teléfono: ${companyInfo.telefono}`]);
      if (companyInfo.email) companyRows.push([`Email: ${companyInfo.email}`]);
      companyRows.push([]); // Empty row
    }
    
    // Report info rows
    const infoRows = [
      [`Reporte de ${getTypeLabel(excelExportType)}`],
      [`Generado: ${format(new Date(), 'dd/MM/yyyy HH:mm')}`],
      [`Total de registros: ${exportData.length}`],
      [] // Empty row
    ];

    // Combine all rows
    const allRows = [...companyRows, ...infoRows, headers, ...rows];
    const ws = XLSX.utils.aoa_to_sheet(allRows);
    
    // Configurar anchos de columnas
    const colWidths = headers.map((_, i) => ({
      wch: Math.max(
        headers[i].length,
        ...rows.map(row => String(row[i] || '').length)
      ) + 2
    }));
    ws['!cols'] = colWidths;

    // Calculate header row position (after company and info rows)
    const headerRowIndex = companyRows.length + infoRows.length;

    // Agregar auto-filtros en la fila de encabezados
    ws['!autofilter'] = { ref: XLSX.utils.encode_range({ 
      s: { r: headerRowIndex, c: 0 }, 
      e: { r: headerRowIndex + rows.length, c: headers.length - 1 } 
    })};

    // Formatear celdas de empresa (primera fila en negrita y más grande)
    if (companyInfo && companyRows.length > 0) {
      const companyCell = XLSX.utils.encode_cell({ r: 0, c: 0 });
      if (ws[companyCell]) {
        ws[companyCell].s = {
          font: { bold: true, sz: 14 },
          alignment: { horizontal: 'left' }
        };
      }
    }

    // Formatear encabezados de reporte
    const reportTitleCell = XLSX.utils.encode_cell({ r: companyRows.length, c: 0 });
    if (ws[reportTitleCell]) {
      ws[reportTitleCell].s = {
        font: { bold: true, sz: 12 }
      };
    }

    // Formatear encabezados de tabla
    for (let c = 0; c < headers.length; c++) {
      const cellRef = XLSX.utils.encode_cell({ r: headerRowIndex, c });
      if (ws[cellRef]) {
        ws[cellRef].s = {
          font: { bold: true },
          fill: { fgColor: { rgb: "8B5CF6" } },
          alignment: { horizontal: 'center' }
        };
      }
    }

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, getTypeLabel(excelExportType));

    XLSX.writeFile(wb, `${excelExportType}-${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
    toast.success(t.stats.excelExportedSuccessfully);
  };

  const exportToWord = async () => {
    if (!exportData || exportData.length === 0) {
      toast.error(t.stats.noDataToExport);
      return;
    }

    const wordExportType = activeSection === 'userReports' ? userReportType : selectedExportType;
    const headers = getTableHeaders(wordExportType);
    const rows = exportData.map(item => getTableRow(item, wordExportType));

    const children: any[] = [];
    
    // Company Header
    if (companyInfo) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: companyInfo.nombre_empresa,
              bold: true,
              size: 32
            })
          ],
          spacing: { after: 100 }
        })
      );
      
      if (companyInfo.ruc) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: `RUC: ${companyInfo.ruc}`, size: 20 })],
            spacing: { after: 50 }
          })
        );
      }
      
      if (companyInfo.direccion) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: `Dirección: ${companyInfo.direccion}`, size: 20 })],
            spacing: { after: 50 }
          })
        );
      }
      
      const contactParts = [];
      if (companyInfo.telefono) contactParts.push(`Tel: ${companyInfo.telefono}`);
      if (companyInfo.email) contactParts.push(`Email: ${companyInfo.email}`);
      
      if (contactParts.length > 0) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: contactParts.join(' | '), size: 20 })],
            spacing: { after: 200 }
          })
        );
      }
    }
    
    // Report Title
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Reporte de ${getTypeLabel(wordExportType)}`,
            bold: true,
            size: 28
          })
        ],
        spacing: { after: 100 }
      })
    );
    
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Generado: ${format(new Date(), 'dd/MM/yyyy HH:mm')}`,
            size: 20
          })
        ],
        spacing: { after: 50 }
      })
    );
    
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Total de registros: ${exportData.length}`,
            size: 20
          })
        ],
        spacing: { after: 200 }
      })
    );

    // Table
    const tableRows = [
      new TableRow({
        children: headers.map(header => 
          new TableCell({
            children: [new Paragraph({
              children: [new TextRun({ text: header, bold: true })],
              alignment: AlignmentType.CENTER
            })],
            shading: {
              fill: "8B5CF6",
            },
            width: {
              size: 100 / headers.length,
              type: WidthType.PERCENTAGE
            }
          })
        ),
        tableHeader: true
      }),
      ...rows.map(row => 
        new TableRow({
          children: row.map(cell => 
            new TableCell({
              children: [new Paragraph({
                children: [new TextRun({ text: String(cell || '') })]
              })],
              width: {
                size: 100 / headers.length,
                type: WidthType.PERCENTAGE
              }
            })
          )
        })
      )
    ];
    
    children.push(
      new Table({
        rows: tableRows,
        width: {
          size: 100,
          type: WidthType.PERCENTAGE
        }
      })
    );

    const doc = new Document({
      sections: [{
        children: children
      }]
    });

    const blob = await Packer.toBlob(doc);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${wordExportType}-${format(new Date(), 'yyyy-MM-dd')}.docx`;
    link.click();
    URL.revokeObjectURL(url);
    
    toast.success(t.stats.wordExportedSuccessfully);
  };

  const handleExport = async () => {
    if (!exportData || exportData.length === 0) {
      toast.error(t.stats.noDataToExport);
      return;
    }
    
    // Show preview dialog instead of exporting directly
    setShowPreviewDialog(true);
  };

  const handleConfirmExport = async () => {
    setIsExporting(true);
    try {
      switch (selectedExportFormat) {
        case 'pdf':
          await exportToPDF();
          break;
        case 'excel':
          await exportToExcel();
          break;
        case 'word':
          await exportToWord();
          break;
      }
    } catch (error) {
      console.error('Error al exportar:', error);
      toast.error(t.stats.exportError);
    } finally {
      setIsExporting(false);
    }
  };

  const handleUserReportExport = async () => {
    if (!exportData || exportData.length === 0) {
      toast.error(t.stats.noDataToExport);
      return;
    }
    
    // Show preview dialog instead of exporting directly
    setShowPreviewDialog(true);
  };

  const handleConfirmUserReportExport = async () => {
    setIsExporting(true);
    try {
      switch (userReportFormat) {
        case 'pdf':
          await exportToPDF();
          break;
        case 'excel':
          await exportToExcel();
          break;
        case 'word':
          await exportToWord();
          break;
      }
    } catch (error) {
      console.error('Error al exportar reporte de usuario:', error);
      toast.error(t.stats.exportError);
    } finally {
      setIsExporting(false);
    }
  };

  const applyFilters = () => {
    setSelectedMonth(tempSelectedMonth);
    setCustomStartDate(tempCustomStartDate);
    setCustomEndDate(tempCustomEndDate);
    setSelectedUser(tempSelectedUser);
    setActiveSection(null); // Close filters panel
    toast.success('Filtros aplicados correctamente');
  };

  const clearFilters = () => {
    setTempSelectedMonth('current');
    setTempCustomStartDate(undefined);
    setTempCustomEndDate(undefined);
    setTempSelectedUser('all');
    setSelectedMonth('current');
    setCustomStartDate(undefined);
    setCustomEndDate(undefined);
    setSelectedUser('all');
    toast.success('Filtros limpiados correctamente');
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-4 md:p-8 animate-fade-in">
        <div className="flex flex-col space-y-2 md:flex-row md:justify-between md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent backdrop-blur-sm border border-primary/20 animate-pulse">
                <FileBarChart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  {t.nav.stats}
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t.stats.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-transparent animate-pulse"></div>
          </div>
          <p className="text-lg font-medium text-muted-foreground animate-pulse">{t.stats.loading}</p>
          <p className="text-sm text-muted-foreground">Cargando estadísticas del sistema...</p>
        </div>
      </div>
    );
  }

  if (isMobile) {
    return (
      <MobileStatsView
        repairs={reparaciones}
        clients={clientes}
        tickets={tickets}
        isLoading={isLoading}
      />
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-8 animate-fade-in">
      {/* Enhanced Header with Gradient */}
      <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:justify-between md:items-start">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent backdrop-blur-sm border border-primary/20">
              <FileBarChart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                {t.nav.stats}
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                {t.stats.subtitle}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Button 
            variant={activeSection === 'filters' ? 'default' : 'outline'}
            className={cn(
              "group transition-all duration-300",
              activeSection === 'filters' && "bg-gradient-to-r from-primary to-primary/80"
            )}
            onClick={() => setActiveSection(activeSection === 'filters' ? null : 'filters')}
          >
            <Filter className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            {t.common.filters}
          </Button>
          
          <Button 
            variant={activeSection === 'export' ? 'default' : 'outline'}
            className={cn(
              "group transition-all duration-300",
              activeSection === 'export' && "bg-gradient-to-r from-primary to-primary/80"
            )}
            onClick={() => setActiveSection(activeSection === 'export' ? null : 'export')}
          >
            <Download className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            {t.stats.export}
          </Button>

          <Button 
            variant={activeSection === 'userReports' ? 'default' : 'outline'}
            className={cn(
              "group transition-all duration-300",
              activeSection === 'userReports' && "bg-gradient-to-r from-primary to-primary/80"
            )}
            onClick={() => setActiveSection(activeSection === 'userReports' ? null : 'userReports')}
          >
            <User className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            {t.stats.userReports}
          </Button>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {activeSection === 'filters' && (
        <Card className="border-primary/20 shadow-lg animate-scale-in overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
          <CardHeader className="relative">
            <CardTitle className="text-lg flex items-center gap-3 font-semibold">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
                <Filter className="w-5 h-5 text-primary" />
              </div>
              {t.stats.advancedFilters}
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="month" className="text-sm font-medium flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  {t.stats.period}
                </Label>
                <Select value={tempSelectedMonth} onValueChange={(value) => {
                  setTempSelectedMonth(value);
                  if (value !== 'custom') {
                    setTempCustomStartDate(undefined);
                    setTempCustomEndDate(undefined);
                  }
                }}>
                  <SelectTrigger id="month">
                    <SelectValue placeholder={t.stats.selectPeriod} />
                  </SelectTrigger>
                  <SelectContent>
                    {monthOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {tempSelectedMonth === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="startDate" className="text-sm font-medium">
                      {t.stats.startDate}
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !tempCustomStartDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {tempCustomStartDate ? format(tempCustomStartDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={tempCustomStartDate}
                          onSelect={setTempCustomStartDate}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate" className="text-sm font-medium">
                      {t.stats.endDate}
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !tempCustomEndDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {tempCustomEndDate ? format(tempCustomEndDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={tempCustomEndDate}
                          onSelect={setTempCustomEndDate}
                          initialFocus
                          className="pointer-events-auto"
                          disabled={(date) => tempCustomStartDate ? date < tempCustomStartDate : false}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="user" className="text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {t.stats.filterByUser}
                </Label>
                <Select value={tempSelectedUser} onValueChange={setTempSelectedUser}>
                  <SelectTrigger id="user">
                    <SelectValue placeholder={t.stats.selectUser} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.stats.allUsers}</SelectItem>
                    {users.map((user: any) => (
                      <SelectItem key={user.usuario_id} value={user.usuario_id.toString()}>
                        {user.nombre} {user.apellido}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <Button 
                onClick={applyFilters}
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300"
              >
                <Filter className="w-4 h-4 mr-2" />
                {t.stats.applyFilters}
              </Button>
              <Button 
                variant="outline"
                onClick={clearFilters}
                className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-300"
              >
                {t.common.clearFilters}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Export Panel */}
      {activeSection === 'export' && (
        <Card className="border-primary/20 shadow-lg animate-scale-in overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-transparent pointer-events-none" />
          <CardHeader className="relative">
            <CardTitle className="text-lg flex items-center gap-3 font-semibold">
              <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/10">
                <Download className="w-5 h-5 text-green-600 dark:text-green-500" />
              </div>
              {t.stats.exportData}
            </CardTitle>
            <CardDescription className="text-sm">
              Exporta información del sistema en diferentes formatos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dataType" className="text-sm font-medium">
                  {t.stats.selectDataType}
                </Label>
                <Select value={selectedExportType} onValueChange={(value) => setSelectedExportType(value as ExportType)}>
                  <SelectTrigger id="dataType">
                    <SelectValue placeholder={t.stats.selectDataType} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tickets">Tickets</SelectItem>
                    <SelectItem value="repairs">Reparaciones</SelectItem>
                    <SelectItem value="deliveries">Entregas</SelectItem>
                    <SelectItem value="clients">Clientes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="format" className="text-sm font-medium">
                  {t.stats.selectFormat}
                </Label>
                <Select value={selectedExportFormat} onValueChange={(value) => setSelectedExportFormat(value as ExportFormat)}>
                  <SelectTrigger id="format">
                    <SelectValue placeholder={t.stats.selectFormat} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        PDF
                      </div>
                    </SelectItem>
                    <SelectItem value="excel">
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4" />
                        Excel
                      </div>
                    </SelectItem>
                    <SelectItem value="word">
                      <div className="flex items-center gap-2">
                        <FileIcon className="w-4 h-4" />
                        Word
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Export Filters */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="text-sm font-semibold">{t.stats.exportFilters} ({t.stats.optional})</h3>
              
              {/* ID Range Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startId" className="text-sm">
                    {t.stats.exportStartId}
                  </Label>
                  <Input
                    id="startId"
                    type="number"
                    placeholder={t.stats.exampleStartId}
                    value={exportStartId}
                    onChange={(e) => setExportStartId(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    {t.stats.leaveEmptyFromFirst}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endId" className="text-sm">
                    {t.stats.exportEndId}
                  </Label>
                  <Input
                    id="endId"
                    type="number"
                    placeholder={t.stats.exampleEndId}
                    value={exportEndId}
                    onChange={(e) => setExportEndId(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    {t.stats.leaveEmptyToLast}
                  </p>
                </div>
              </div>

              {/* Date Range Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">
                    {t.stats.exportStartDate}
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !exportStartDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {exportStartDate ? format(exportStartDate, "PPP", { locale: es }) : t.stats.selectDate}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={exportStartDate}
                        onSelect={setExportStartDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <p className="text-xs text-muted-foreground">
                    {t.stats.leaveEmptyForGeneral}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm">
                    {t.stats.exportEndDate}
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !exportEndDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {exportEndDate ? format(exportEndDate, "PPP", { locale: es }) : t.stats.selectDate}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={exportEndDate}
                        onSelect={setExportEndDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <p className="text-xs text-muted-foreground">
                    {t.stats.leaveEmptyForGeneral}
                  </p>
                </div>
              </div>

              {/* Clear Export Filters Button */}
              {(exportStartId || exportEndId || exportStartDate || exportEndDate) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setExportStartId('');
                    setExportEndId('');
                    setExportStartDate(undefined);
                    setExportEndDate(undefined);
                  }}
                  className="w-full"
                >
                  {t.stats.clearExportFilters}
                </Button>
              )}
            </div>

            <div className="pt-4">
              <Button
                onClick={handleExport}
                disabled={isExporting || exportDataLoading || !exportData || exportData.length === 0}
                className="w-full md:w-auto bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                {isExporting ? t.stats.exporting : `${t.stats.exportTo} ${selectedExportFormat.toUpperCase()}`}
              </Button>
              {exportData && exportData.length > 0 && (
                <p className="text-sm text-muted-foreground mt-2 flex items-center gap-2">
                  <FileBarChart className="h-4 w-4" />
                  {exportData.length} {t.stats.recordsAvailable}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* User Reports Panel */}
      {activeSection === 'userReports' && (
        <Card className="border-primary/20 shadow-lg animate-scale-in overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent pointer-events-none" />
          <CardHeader className="relative">
            <CardTitle className="text-lg flex items-center gap-3 font-semibold">
              <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-500/10">
                <User className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              {t.stats.userReports}
            </CardTitle>
            <CardDescription className="text-sm">
              Genera reportes específicos de actividad por usuario
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="reportType" className="text-sm font-medium">
                  Tipo de Reporte
                </Label>
                <Select value={userReportType} onValueChange={(value) => setUserReportType(value as ExportType)}>
                  <SelectTrigger id="reportType">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ticketsByUser">{t.stats.reportTypes.ticketsByUser}</SelectItem>
                    <SelectItem value="repairsByUser">{t.stats.reportTypes.repairsByUser}</SelectItem>
                    <SelectItem value="deliveriesByUser">{t.stats.reportTypes.deliveriesByUser}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reportUser" className="text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Seleccionar Usuario
                </Label>
                <Select value={userReportUser} onValueChange={setUserReportUser}>
                  <SelectTrigger id="reportUser">
                    <SelectValue placeholder="Todos los usuarios" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los usuarios</SelectItem>
                    {users.map((user: any) => (
                      <SelectItem key={user.usuario_id} value={user.usuario_id.toString()}>
                        {user.nombre} {user.apellido}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reportFormat" className="text-sm font-medium">
                  {t.stats.selectFormat}
                </Label>
                <Select value={userReportFormat} onValueChange={(value) => setUserReportFormat(value as ExportFormat)}>
                  <SelectTrigger id="reportFormat">
                    <SelectValue placeholder={t.stats.selectFormat} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        PDF
                      </div>
                    </SelectItem>
                    <SelectItem value="excel">
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4" />
                        Excel
                      </div>
                    </SelectItem>
                    <SelectItem value="word">
                      <div className="flex items-center gap-2">
                        <FileIcon className="w-4 h-4" />
                        Word
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="userReportStartDate" className="text-sm font-medium">
                  Fecha Desde
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !userReportStartDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {userReportStartDate ? format(userReportStartDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={userReportStartDate}
                      onSelect={setUserReportStartDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="userReportEndDate" className="text-sm font-medium">
                  Fecha Hasta
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !userReportEndDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {userReportEndDate ? format(userReportEndDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={userReportEndDate}
                      onSelect={setUserReportEndDate}
                      initialFocus
                      className="pointer-events-auto"
                      disabled={(date) => userReportStartDate ? date < userReportStartDate : false}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="pt-4">
              <Button
                onClick={handleUserReportExport}
                disabled={isExporting || exportDataLoading}
                className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 transition-all duration-300"
              >
                <FileBarChart className="w-4 h-4 mr-2" />
                {isExporting ? t.stats.generating : `Generar Reporte ${userReportFormat.toUpperCase()}`}
              </Button>
              {userReportUser !== 'all' && (
                <p className="text-sm text-muted-foreground mt-2 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Usuario: {users.find((u: any) => u.usuario_id.toString() === userReportUser)?.nombre} {users.find((u: any) => u.usuario_id.toString() === userReportUser)?.apellido}
                </p>
              )}
              {userReportStartDate && userReportEndDate && (
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4" />
                  Período: {format(new Date(userReportStartDate), 'dd/MM/yyyy')} - {format(new Date(userReportEndDate), 'dd/MM/yyyy')}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Enhanced Stats Cards with Gradients */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium">
              {t.stats.totalRepairs}
            </CardTitle>
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-500/10">
              <Wrench className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold bg-gradient-to-br from-blue-600 to-blue-400 bg-clip-text text-transparent">
              {ticketsStats?.total || summaryStats?.totalRepairs || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {t.stats.timeRange}: {selectedMonth === 'current' ? t.stats.currentMonth : monthOptions.find(m => m.value === selectedMonth)?.label}
            </p>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium">
              {t.stats.estimatedRevenue}
            </CardTitle>
            <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-5 w-5 text-green-600 dark:text-green-400"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold bg-gradient-to-br from-green-600 to-green-400 bg-clip-text text-transparent">
              ${summaryStats?.totalRevenue?.toLocaleString() || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {t.stats.basedOnCompleted}
            </p>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium">
              {t.clients.totalClients}
            </CardTitle>
            <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-500/10">
              <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold bg-gradient-to-br from-purple-600 to-purple-400 bg-clip-text text-transparent">
              {summaryStats?.totalClients || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {t.clients.registeredClients}
            </p>
          </CardContent>
        </Card>
        
        <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium">{t.stats.completionRate}</CardTitle>
            <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-500/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-5 w-5 text-orange-600 dark:text-orange-400"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold bg-gradient-to-br from-orange-600 to-orange-400 bg-clip-text text-transparent">
              {summaryStats?.completionRate}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Tasa de finalización
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Enhanced Charts with Better Styling */}
      <Tabs defaultValue="reparaciones" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 gap-2 h-auto p-1 bg-muted/50">
          <TabsTrigger 
            value="reparaciones" 
            className="text-xs md:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-primary/80 data-[state=active]:text-primary-foreground transition-all"
          >
            {t.nav.repairs}
          </TabsTrigger>
          <TabsTrigger 
            value="clientes" 
            className="text-xs md:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-primary/80 data-[state=active]:text-primary-foreground transition-all"
          >
            {t.nav.clients}
          </TabsTrigger>
          <TabsTrigger 
            value="tendencias" 
            className="text-xs md:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-primary/80 data-[state=active]:text-primary-foreground transition-all"
          >
            {t.stats.trends}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="reparaciones" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            {/* Monthly repairs chart */}
            <Card className="lg:col-span-2 border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary/60" />
                  {t.stats.repairsByMonth}
                </CardTitle>
                <CardDescription className="text-sm">
                  {t.stats.repairsComparison}
                </CardDescription>
              </CardHeader>
              <CardContent className="h-64 md:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData?.monthlyData || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="reparaciones" fill="#8884d8" name={t.stats.received} />
                    <Bar dataKey="completadas" fill="#82ca9d" name={t.common.completed} />
                    <Bar dataKey="canceladas" fill="#ff8042" name={t.stats.cancelled} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            {/* Equipment type distribution */}
            <Card className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary/60" />
                  {t.stats.repairsByType}
                </CardTitle>
                <CardDescription className="text-sm">
                  {t.stats.distributionByEquipment}
                </CardDescription>
              </CardHeader>
              <CardContent className="h-64 md:h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData?.equipmentData || []}
                      cx="50%"
                      cy="50%"
                      outerRadius={60}
                      fill="#8884d8"
                      dataKey="value"
                      nameKey="name"
                      label={(entry) => entry.name}
                    >
                      {(chartData?.equipmentData || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(${index * 45}, 70%, 50%)`} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            {/* Weekly activity */}
            <Card className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary/60" />
                  {t.stats.weeklyActivity}
                </CardTitle>
                <CardDescription className="text-sm">
                  {t.stats.dailyRepairsLastWeek}
                </CardDescription>
              </CardHeader>
              <CardContent className="h-64 md:h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData?.weeklyData || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="reparaciones" stroke="#8884d8" name={t.stats.received} activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="completadas" stroke="#82ca9d" name={t.common.completed} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="clientes" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            {/* Client Growth Chart */}
            <Card className="lg:col-span-2 border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary/60" />
                  Crecimiento de Clientes
                </CardTitle>
                <CardDescription className="text-sm">
                  Registro de nuevos clientes en los últimos 7 meses
                </CardDescription>
              </CardHeader>
              <CardContent className="h-64 md:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData?.monthlyClients || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorClientes" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="clientes" 
                      stroke="#8884d8" 
                      fillOpacity={1} 
                      fill="url(#colorClientes)" 
                      name="Nuevos Clientes" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Clients Chart */}
            <Card className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary/60" />
                  Clientes Frecuentes
                </CardTitle>
                <CardDescription className="text-sm">
                  Top 5 clientes con más servicios
                </CardDescription>
              </CardHeader>
              <CardContent className="h-64 md:h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData?.topClients || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="servicios" fill="#82ca9d" name="Servicios" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Client Summary Stats */}
            <Card className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary/60" />
                  Resumen de Clientes
                </CardTitle>
                <CardDescription className="text-sm">
                  Estadísticas generales de la base de clientes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                      <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total de Clientes</p>
                      <p className="text-2xl font-bold">{filteredClientes.length}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Clientes Activos</p>
                      <p className="text-2xl font-bold">
                        {filteredClientes.filter((c: any) => {
                          const hasRecentService = filteredReparaciones.some((r: any) => 
                            r.cli_nombre === c.cli_nombre && 
                            new Date(r.rep_fecha_inicio) > new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
                          );
                          return hasRecentService;
                        }).length}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                      <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Nuevos Este Mes</p>
                      <p className="text-2xl font-bold">
                        {filteredClientes.filter((c: any) => {
                          const regDate = new Date(c.cli_fecha_registro);
                          const now = new Date();
                          return regDate.getMonth() === now.getMonth() && 
                                 regDate.getFullYear() === now.getFullYear();
                        }).length}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        
        <TabsContent value="tendencias" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
            <Card className="lg:col-span-2 border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-primary/60" />
                  {t.stats.businessTrends}
                </CardTitle>
                <CardDescription className="text-sm">
                  {t.stats.trendsAnalysis}
                </CardDescription>
              </CardHeader>
              <CardContent className="h-64 md:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData?.monthlyData || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="reparaciones" stroke="#8884d8" fill="#8884d8" name={t.stats.totalRepairs} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Export Preview Dialog */}
      <ExportPreviewDialog
        open={showPreviewDialog}
        onOpenChange={setShowPreviewDialog}
        onConfirm={activeSection === 'userReports' ? handleConfirmUserReportExport : handleConfirmExport}
        exportType={getTypeLabel(activeSection === 'userReports' ? userReportType : selectedExportType)}
        exportFormat={activeSection === 'userReports' ? userReportFormat : selectedExportFormat}
        data={exportData || []}
        companyInfo={companyInfo || { nombre_empresa: 'Tecnoservicios J.A.' }}
        headers={getTableHeaders(activeSection === 'userReports' ? userReportType : selectedExportType)}
        getRowData={(item) => getTableRow(item, activeSection === 'userReports' ? userReportType : selectedExportType)}
        exportFilters={{
          startId: exportStartId,
          endId: exportEndId,
          startDate: exportStartDate,
          endDate: exportEndDate
        }}
      />
    </div>
  );
};

export default Stats;
