import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, X } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface EquipmentFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  onClearFilters: () => void;
  clientFilter: string;
  onClientFilterChange: (value: string) => void;
  dateFilter: string;
  onDateFilterChange: (value: string) => void;
  equipmentIdFilter?: string;
  onEquipmentIdFilterChange?: (value: string) => void;
  locationFilter?: string;
  onLocationFilterChange?: (value: string) => void;
}

export function EquipmentFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortChange,
  onClearFilters,
  clientFilter,
  onClientFilterChange,
  dateFilter,
  onDateFilterChange,
  equipmentIdFilter = '',
  onEquipmentIdFilterChange,
  locationFilter: locationFilterProp,
  onLocationFilterChange
}: EquipmentFiltersProps) {
  const { t } = useI18n();

  const locationFilter = locationFilterProp || 'all';
  const hasActiveFilters = searchTerm || statusFilter !== 'all' || sortBy !== 'nombre' || dateFilter !== 'all' || equipmentIdFilter || locationFilter !== 'all';

  return (
    <div className="space-y-4 mb-6 p-4 rounded-lg bg-gradient-to-r from-muted/30 via-muted/20 to-background border border-border/50">
      {/* Main Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary" />
            <Input
              placeholder={t.filters.searchByNameCedulaModelLocationFault}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 border-primary/20 focus:border-primary transition-colors"
            />
          </div>

        {hasActiveFilters && (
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

      {/* Secondary Filters Row */}
      <div className="flex flex-col sm:flex-row gap-2">
        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t.filters.status} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.filters.all}</SelectItem>
            <SelectItem value="with_faults">{t.equipment.withFaults}</SelectItem>
            <SelectItem value="working">{t.equipment.working}</SelectItem>
          </SelectContent>
        </Select>

        {/* Location Filter */}
        {onLocationFilterChange && (
          <Select value={locationFilter} onValueChange={onLocationFilterChange}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder={t.equipment.location} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.filters.allLocations}</SelectItem>
              <SelectItem value="Taller">{t.forms.workshop}</SelectItem>
              <SelectItem value="Almacén">{t.forms.warehouse}</SelectItem>
              <SelectItem value="Casa">{t.forms.home}</SelectItem>
            </SelectContent>
          </Select>
        )}

        {/* Date Filter */}
        <Select value={dateFilter} onValueChange={onDateFilterChange}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t.filters.date} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.filters.allTime}</SelectItem>
            <SelectItem value="today">{t.filters.today}</SelectItem>
            <SelectItem value="week">{t.filters.thisWeek}</SelectItem>
            <SelectItem value="month">{t.filters.thisMonth}</SelectItem>
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={t.filters.sortBy} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="nombre">{t.filters.nameAZ}</SelectItem>
            <SelectItem value="nombre_desc">{t.filters.nameZA}</SelectItem>
            <SelectItem value="fecha_desc">{t.filters.newest}</SelectItem>
            <SelectItem value="fecha_asc">{t.filters.oldest}</SelectItem>
            <SelectItem value="cliente">{t.filters.searchByClient}</SelectItem>
            <SelectItem value="fallas_primero">{t.equipment.faultsFirst}</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
