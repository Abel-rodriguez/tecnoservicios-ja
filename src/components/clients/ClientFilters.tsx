import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Search, X, Filter, Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
interface ClientFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  onClearFilters: () => void;
  dateFrom?: Date;
  dateTo?: Date;
  onDateFromChange?: (date: Date | undefined) => void;
  onDateToChange?: (date: Date | undefined) => void;
  hasActiveTickets?: string;
  onHasActiveTicketsChange?: (value: string) => void;
}
export function ClientFilters({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  onClearFilters,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  hasActiveTickets,
  onHasActiveTicketsChange
}: ClientFiltersProps) {
  const {
    t
  } = useI18n();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const activeFiltersCount = [searchTerm, sortBy !== 'nombre', dateFrom, dateTo, hasActiveTickets !== undefined && hasActiveTickets !== 'all'].filter(Boolean).length;
  return <div className="space-y-4 mb-6">
      {/* Main search and basic filters */}
      <div className="p-4 rounded-lg bg-gradient-to-r from-muted/30 via-muted/20 to-background border border-border/50">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary" />
            <Input placeholder={t.filters.searchByNameIdPhone} value={searchTerm} onChange={e => onSearchChange(e.target.value)} className="pl-10 border-primary/20 focus:border-primary transition-colors" />
          </div>

          {/* Sort */}
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder={t.common.sortBy} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nombre">{t.clients.nameAscending}</SelectItem>
                <SelectItem value="nombre_desc">{t.clients.nameDescending}</SelectItem>
                <SelectItem value="fecha_desc">{t.clients.dateDescending}</SelectItem>
                <SelectItem value="fecha_asc">{t.clients.dateAscending}</SelectItem>
                <SelectItem value="cedula">{t.clients.cedula}</SelectItem>
              </SelectContent>
            </Select>

            {/* Advanced filters toggle */}
            

            {activeFiltersCount > 0 && <Button variant="outline" size="icon" onClick={onClearFilters} className="shrink-0 hover:bg-destructive/10 hover:text-destructive">
                <X className="w-4 h-4" />
              </Button>}
          </div>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Date From */}
            {onDateFromChange && <div className="space-y-2">
                <Label>{t.filters.registeredFrom}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateFrom ? format(dateFrom, 'PPP', {
                  locale: es
                }) : t.filters.selectDate}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={dateFrom} onSelect={onDateFromChange} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>}

            {/* Date To */}
            {onDateToChange && <div className="space-y-2">
                <Label>{t.filters.registeredTo}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateTo ? format(dateTo, 'PPP', {
                  locale: es
                }) : t.filters.selectDate}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={dateTo} onSelect={onDateToChange} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>}

            {/* Has Active Tickets Filter */}
            {onHasActiveTicketsChange && <div className="space-y-2">
                <Label>{t.filters.clientActivity}</Label>
                <Select value={hasActiveTickets?.toString() || 'all'} onValueChange={onHasActiveTicketsChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.filters.allClients}</SelectItem>
                    <SelectItem value="true">{t.filters.withActiveServices}</SelectItem>
                    <SelectItem value="false">{t.filters.withoutServices}</SelectItem>
                  </SelectContent>
                </Select>
              </div>}
          </div>}
      </div>
    </div>;
}