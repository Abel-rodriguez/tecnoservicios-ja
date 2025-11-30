import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Search, Filter, X, Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TicketFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  onClearFilters: () => void;
  ticketIdFilter?: string;
  onTicketIdFilterChange?: (value: string) => void;
  dateFrom?: Date;
  dateTo?: Date;
  onDateFromChange?: (date: Date | undefined) => void;
  onDateToChange?: (date: Date | undefined) => void;
  statusFilter?: string;
  onStatusFilterChange?: (value: string) => void;
}

export function TicketFilters({ 
  searchTerm, 
  onSearchChange, 
  sortBy, 
  onSortChange,
  onClearFilters,
  ticketIdFilter = '',
  onTicketIdFilterChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  statusFilter = 'all',
  onStatusFilterChange,
}: TicketFiltersProps) {
  const { t } = useI18n();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const activeFiltersCount = [
    searchTerm,
    sortBy !== 'fecha_desc',
    ticketIdFilter,
    dateFrom,
    dateTo,
    statusFilter !== 'all'
  ].filter(Boolean).length;

  return (
    <div className="space-y-4 mb-6">
      <div className="p-4 rounded-lg bg-gradient-to-r from-muted/30 via-muted/20 to-background border border-border/50">
        {/* Main Search Bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary" />
            <Input
              placeholder={t.filters.searchByTicketClientEquipment}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 border-primary/20 focus:border-primary transition-colors"
            />
          </div>

          <div className="flex gap-2">
            {/* Sort */}
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger className="w-full sm:w-[180px] border-primary/20">
                <SelectValue placeholder={t.filters.sortBy} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fecha_desc">{t.filters.newest}</SelectItem>
                <SelectItem value="fecha_asc">{t.filters.oldest}</SelectItem>
                <SelectItem value="cliente">{t.filters.searchByClient}</SelectItem>
                <SelectItem value="ticket">{t.filters.searchByTicket}</SelectItem>
              </SelectContent>
            </Select>

            {/* Advanced Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="shrink-0"
            >
              <Filter className="w-4 h-4 mr-2" />
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="mr-2 h-5 min-w-5 rounded-full bg-primary text-primary-foreground">
                  {activeFiltersCount}
                </Badge>
              )}
              <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            </Button>

            {activeFiltersCount > 0 && (
              <Button
                variant="outline"
                size="icon"
                onClick={onClearFilters}
                className="shrink-0 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Ticket ID Filter */}
            {onTicketIdFilterChange && (
              <div className="space-y-2">
                <Label>{t.filters.ticketNumber}</Label>
                <Input
                  placeholder="#123"
                  value={ticketIdFilter}
                  onChange={(e) => onTicketIdFilterChange(e.target.value)}
                  type="number"
                />
              </div>
            )}

            {/* Status Filter */}
            {onStatusFilterChange && (
              <div className="space-y-2">
                <Label>{t.common.status}</Label>
                <Select value={statusFilter} onValueChange={onStatusFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.filters.allStatus}</SelectItem>
                    <SelectItem value="pending">{t.filters.pending}</SelectItem>
                    <SelectItem value="in_progress">{t.filters.inProgress}</SelectItem>
                    <SelectItem value="completed">{t.filters.completed}</SelectItem>
                    <SelectItem value="delivered">{t.filters.delivered}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Date From */}
            {onDateFromChange && (
              <div className="space-y-2">
                <Label>{t.filters.dateFrom}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateFrom ? format(dateFrom, 'PPP', { locale: es }) : t.filters.selectDate}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateFrom}
                      onSelect={onDateFromChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}

            {/* Date To */}
            {onDateToChange && (
              <div className="space-y-2">
                <Label>{t.filters.dateTo}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateTo ? format(dateTo, 'PPP', { locale: es }) : t.filters.selectDate}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dateTo}
                      onSelect={onDateToChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
