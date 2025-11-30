import { useState } from 'react';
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
interface DeliveryFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  paymentFilter: string;
  onPaymentFilterChange: (value: string) => void;
  onClearFilters: () => void;
  dateFrom?: Date;
  dateTo?: Date;
  onDateFromChange?: (date: Date | undefined) => void;
  onDateToChange?: (date: Date | undefined) => void;
  minAmount?: string;
  maxAmount?: string;
  onMinAmountChange?: (value: string) => void;
  onMaxAmountChange?: (value: string) => void;
  warrantyFilter?: string;
  onWarrantyFilterChange?: (value: string) => void;
}
export function DeliveryFilters({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  paymentFilter,
  onPaymentFilterChange,
  onClearFilters,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  minAmount = '',
  maxAmount = '',
  onMinAmountChange,
  onMaxAmountChange,
  warrantyFilter = 'all',
  onWarrantyFilterChange
}: DeliveryFiltersProps) {
  const {
    t
  } = useI18n();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const activeFiltersCount = [searchTerm, sortBy !== 'fecha_desc', paymentFilter !== 'all', dateFrom, dateTo, minAmount, maxAmount, warrantyFilter !== 'all'].filter(Boolean).length;
  return <div className="space-y-4 mb-6">
      <div className="p-4 rounded-lg bg-gradient-to-r from-muted/30 via-muted/20 to-background border border-border/50">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary" />
            <Input placeholder={t.filters.searchByTicketClientEquipmentDeliverer} value={searchTerm} onChange={e => onSearchChange(e.target.value)} className="pl-10 border-primary/20 focus:border-primary transition-colors" />
          </div>

          {/* Controls */}
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={onSortChange}>
              <SelectTrigger className="w-full sm:w-[180px] border-primary/20">
                <SelectValue placeholder={t.filters.sortBy} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fecha_desc">{t.filters.newest}</SelectItem>
                <SelectItem value="fecha_asc">{t.filters.oldest}</SelectItem>
                <SelectItem value="cliente">{t.filters.searchByClient}</SelectItem>
                <SelectItem value="ticket">{t.filters.searchByTicket}</SelectItem>
                <SelectItem value="monto_desc">{t.filters.highestAmount}</SelectItem>
                <SelectItem value="monto_asc">{t.filters.lowestAmount}</SelectItem>
              </SelectContent>
            </Select>

            <Select value={paymentFilter} onValueChange={onPaymentFilterChange}>
              <SelectTrigger className="w-full sm:w-[180px] border-primary/20">
                <SelectValue placeholder={t.deliveries.paymentStatusFilter} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.deliveries.all}</SelectItem>
                <SelectItem value="partial">{t.deliveries.withPayments}</SelectItem>
                <SelectItem value="full">{t.deliveries.fullyPaidFilter}</SelectItem>
              </SelectContent>
            </Select>

            

            {activeFiltersCount > 0 && <Button variant="outline" size="icon" onClick={onClearFilters} className="shrink-0 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-200">
                <X className="w-4 h-4" />
              </Button>}
          </div>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date From */}
            {onDateFromChange && <div className="space-y-2">
                <Label>{t.filters.deliveryFrom}</Label>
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
                <Label>{t.filters.deliveryTo}</Label>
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

            {/* Min Amount */}
            {onMinAmountChange && <div className="space-y-2">
                <Label>{t.filters.minAmount}</Label>
                <div className="relative">
                  <DollarSign className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="0.00" value={minAmount} onChange={e => onMinAmountChange(e.target.value)} type="number" className="pl-8" />
                </div>
              </div>}

            {/* Max Amount */}
            {onMaxAmountChange && <div className="space-y-2">
                <Label>{t.filters.maxAmount}</Label>
                <div className="relative">
                  <DollarSign className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="9999.99" value={maxAmount} onChange={e => onMaxAmountChange(e.target.value)} type="number" className="pl-8" />
                </div>
              </div>}

            {/* Warranty Filter */}
            {onWarrantyFilterChange && <div className="space-y-2">
                <Label>{t.filters.warrantyStatus}</Label>
                <Select value={warrantyFilter} onValueChange={onWarrantyFilterChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.filters.allWarranties}</SelectItem>
                    <SelectItem value="active">{t.filters.activeWarranty}</SelectItem>
                    <SelectItem value="expired">{t.filters.expiredWarranty}</SelectItem>
                    <SelectItem value="expiring_soon">{t.filters.expiringSoon}</SelectItem>
                  </SelectContent>
                </Select>
              </div>}
          </div>}
      </div>
    </div>;
}