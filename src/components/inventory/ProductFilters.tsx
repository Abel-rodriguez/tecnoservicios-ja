
import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, X, AlertTriangle } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: number | undefined;
  setSelectedCategory: (category: number | undefined) => void;
  categorias: any[];
  showLowStockOnly?: boolean;
  setShowLowStockOnly?: (show: boolean) => void;
  sortBy?: string;
  setSortBy?: (sort: string) => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categorias,
  showLowStockOnly = false,
  setShowLowStockOnly,
  sortBy = 'nombre',
  setSortBy
}) => {
  const { t } = useI18n();
  const [openCategoryCombobox, setOpenCategoryCombobox] = useState(false);
  
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory(undefined);
    if (setShowLowStockOnly) {
      setShowLowStockOnly(false);
    }
    if (setSortBy) {
      setSortBy('nombre');
    }
  };

  const hasActiveFilters = searchTerm || selectedCategory || showLowStockOnly || sortBy !== 'nombre';
  
  const selectedCategoryName = categorias.find(c => c.categoria_id === selectedCategory)?.categoria_nombre;

  return (
    <Card className="bg-gradient-to-r from-muted/30 via-muted/20 to-background border-border/50">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-4 w-4 text-primary" />
          <h3 className="font-medium">{t.common.filters}</h3>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="ml-auto text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
            >
              <X className="h-4 w-4 mr-1" />
              {t.filters.clearFilters}
            </Button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {/* Search */}
          <div className="space-y-2 lg:col-span-2">
            <Label htmlFor="search">{t.inventory.searchProducts}</Label>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-primary" />
              <Input
                id="search"
                placeholder="Buscar por nombre, código, lote, ubicación..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 border-primary/20 focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <Label>{t.inventory.category}</Label>
            <Popover open={openCategoryCombobox} onOpenChange={setOpenCategoryCombobox}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openCategoryCombobox}
                  className="w-full justify-between"
                >
                  {selectedCategoryName || t.inventory.allCategories}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput placeholder={t.filters.searchByName} />
                  <CommandList>
                    <CommandEmpty>{t.inventory.noCategoriesFound}</CommandEmpty>
                    <CommandGroup>
                      <CommandItem
                        value="all"
                        onSelect={() => {
                          setSelectedCategory(undefined);
                          setOpenCategoryCombobox(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            !selectedCategory ? "opacity-100" : "opacity-0"
                          )}
                        />
                        {t.inventory.allCategories}
                      </CommandItem>
                      {categorias.map((categoria) => (
                        <CommandItem
                          key={categoria.categoria_id}
                          value={categoria.categoria_nombre}
                          onSelect={() => {
                            setSelectedCategory(categoria.categoria_id);
                            setOpenCategoryCombobox(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              selectedCategory === categoria.categoria_id ? "opacity-100" : "opacity-0"
                            )}
                          />
                          {categoria.categoria_nombre}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Sort By */}
          {setSortBy && (
            <div className="space-y-2">
              <Label>{t.common.sortBy}</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder={t.common.sortBy} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nombre">{t.filters.nameAZ}</SelectItem>
                  <SelectItem value="nombre_desc">{t.filters.nameZA}</SelectItem>
                  <SelectItem value="precio_desc">{t.filters.highestPrice}</SelectItem>
                  <SelectItem value="precio_asc">{t.filters.lowestPrice}</SelectItem>
                  <SelectItem value="stock_desc">{t.filters.highestStock}</SelectItem>
                  <SelectItem value="stock_asc">{t.filters.lowestStock}</SelectItem>
                  <SelectItem value="categoria">{t.filters.searchByCategory}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Low Stock Filter */}
          {setShowLowStockOnly && (
            <div className="space-y-2">
              <Label>{t.inventory.specialFilters}</Label>
              <div className="flex items-center space-x-3 p-3 border rounded-lg">
                <Switch
                  id="low-stock"
                  checked={showLowStockOnly}
                  onCheckedChange={setShowLowStockOnly}
                />
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <Label htmlFor="low-stock" className="text-sm cursor-pointer">
                    {t.inventory.onlyLowStock}
                  </Label>
                </div>
              </div>
            </div>
          )}

          {/* Filter Summary */}
          <div className="space-y-2 lg:col-span-2">
            <Label>{t.inventory.activeFilters}</Label>
            <div className="space-y-1">
              {searchTerm && (
                <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {t.filters.searchPlaceholder}: "{searchTerm}"
                </div>
              )}
              {selectedCategory && (
                <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {t.inventory.category}: {categorias.find(c => c.categoria_id === selectedCategory)?.categoria_nombre}
                </div>
              )}
              {sortBy !== 'nombre' && setSortBy && (
                <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {t.common.sortBy}: {sortBy}
                </div>
              )}
              {showLowStockOnly && (
                <div className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">
                  {t.inventory.onlyLowStockProducts}
                </div>
              )}
              {!hasActiveFilters && (
                <div className="text-xs text-muted-foreground">
                  {t.inventory.noActiveFilters}
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
