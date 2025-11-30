import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Search, Filter, X, Calendar as CalendarIcon, ChevronDown, DollarSign } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
interface RepairFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filterStatus: string;
  onFilterStatusChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  totalResults?: number;
  onClearFilters: () => void;
  dateFrom?: Date;
  dateTo?: Date;
  onDateFromChange?: (date: Date | undefined) => void;
  onDateToChange?: (date: Date | undefined) => void;
  minCost?: string;
  maxCost?: string;
  onMinCostChange?: (value: string) => void;
  onMaxCostChange?: (value: string) => void;
}
export function RepairFilters({
  searchTerm,
  onSearchChange,
  filterStatus,
  onFilterStatusChange,
  sortBy,
  onSortChange,
  totalResults,
  onClearFilters,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  minCost = '',
  maxCost = '',
  onMinCostChange,
  onMaxCostChange
}: RepairFiltersProps) {
  const {
    t
  } = useI18n();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const activeFiltersCount = [searchTerm, filterStatus !== 'all', sortBy !== 'fecha_desc', dateFrom, dateTo, minCost, maxCost].filter(Boolean).length;
  return <Card className="bg-gradient-to-r from-muted/30 via-muted/20 to-background border-border/50">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <CardTitle className="text-base md:text-lg flex items-center gap-2">
            <Filter className="h-4 w-4 text-primary" />
            {t.filters.searchPlaceholder}
            {totalResults !== undefined && <Badge variant="secondary" className="ml-2 bg-primary/10 text-primary border-primary/20">
                {totalResults}
              </Badge>}
            {activeFiltersCount > 0 && <Badge variant="secondary" className="ml-2 h-5 min-w-5 rounded-full bg-primary text-primary-foreground">
                {activeFiltersCount}
              </Badge>}
          </CardTitle>
          <div className="flex gap-2">
            {activeFiltersCount > 0 && <Button variant="outline" size="sm" onClick={onClearFilters} className="w-full sm:w-auto hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-200">
                <X className="h-4 w-4 mr-1" />
                {t.filters.clearFilters}
              </Button>}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 transition-all duration-300">
          {/* Search Input - Grows when focused */}
          <div className={`relative transition-all duration-300 ${isSearchFocused ? 'flex-[2]' : 'flex-1'}`}>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary" />
            <Input placeholder={t.filters.searchByTicketEquipmentTech} value={searchTerm} onChange={e => onSearchChange(e.target.value)} onFocus={() => setIsSearchFocused(true)} onBlur={() => setIsSearchFocused(false)} className="pl-10 transition-all duration-300 border-primary/20 focus:border-primary px-[80px]" />
          </div>

          {/* Sort Select */}
          <div className={`transition-all duration-300 ${isSearchFocused ? 'w-full sm:w-36' : 'w-full sm:w-48'}`}>
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger>
                <SelectValue placeholder={t.filters.sortBy} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fecha_desc">{t.filters.newest}</SelectItem>
                <SelectItem value="fecha_asc">{t.filters.oldest}</SelectItem>
                <SelectItem value="cliente">{t.filters.searchByClient}</SelectItem>
                <SelectItem value="ticket">{t.filters.searchByTicket}</SelectItem>
                <SelectItem value="costo_desc">{t.filters.highestCost}</SelectItem>
                <SelectItem value="costo_asc">{t.filters.lowestCost}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div className={`transition-all duration-300 ${isSearchFocused ? 'w-full sm:w-40' : 'w-full sm:w-52'}`}>
            <Select value={filterStatus} onValueChange={onFilterStatusChange}>
              <SelectTrigger>
                <SelectValue placeholder={t.repairs.filterByStatus} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.repairs.allRepairs}</SelectItem>
                <SelectItem value="completed">{t.repairs.completed}</SelectItem>
                <SelectItem value="budget">{t.repairs.budgets}</SelectItem>
                <SelectItem value="in_progress">{t.repairs.inProgress}</SelectItem>
                <SelectItem value="Irreparable">{t.repairs.irreparable}</SelectItem>
                <SelectItem value="Presupuesto Rechazado">{t.repairs.budgetRejected}</SelectItem>
                <SelectItem value="Repuesto No Disponible">{t.repairs.partNotAvailable}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Advanced Toggle */}
          
        </div>

        {/* Advanced Filters */}
        {showAdvanced && <div className="pt-4 border-t border-border/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date From */}
            {onDateFromChange && <div className="space-y-2">
                <Label>{t.filters.dateFrom}</Label>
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
                <Label>{t.filters.dateTo}</Label>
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

            {/* Min Cost */}
            {onMinCostChange && <div className="space-y-2">
                <Label>{t.filters.minCost}</Label>
                <div className="relative">
                  <DollarSign className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="0.00" value={minCost} onChange={e => onMinCostChange(e.target.value)} type="number" className="pl-8" />
                </div>
              </div>}

            {/* Max Cost */}
            {onMaxCostChange && <div className="space-y-2">
                <Label>{t.filters.maxCost}</Label>
                <div className="relative">
                  <DollarSign className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="9999.99" value={maxCost} onChange={e => onMaxCostChange(e.target.value)} type="number" className="pl-8" />
                </div>
              </div>}
          </div>}
      </CardContent>
    </Card>;
}