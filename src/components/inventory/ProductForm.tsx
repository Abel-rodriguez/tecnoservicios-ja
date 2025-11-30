
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useI18n } from '@/contexts/I18nContext';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductFormData {
  producto_nombre: string;
  descripcion: string;
  categoria_id: string;
  precio: string;
  stock_actual: string;
  stock_minimo: string;
  ubicacion: string;
  codigo_producto: string;
  lote: string;
}

interface ProductFormProps {
  formData: ProductFormData;
  setFormData: (data: ProductFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  categorias: any[];
  isSubmitting: boolean;
  editingProduct?: any;
}

const LOCATIONS = ['taller', 'almacen', 'casa'] as const;

export const ProductForm: React.FC<ProductFormProps> = ({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  categorias,
  isSubmitting,
  editingProduct
}) => {
  const { t } = useI18n();
  const [openCategoryCombobox, setOpenCategoryCombobox] = useState(false);
  
  const selectedCategoryName = categorias.find(c => c.categoria_id.toString() === formData.categoria_id)?.categoria_nombre;

  const getLocationLabel = (location: string) => {
    switch (location) {
      case 'taller':
        return t.inventory.locationWorkshop;
      case 'almacen':
        return t.inventory.locationWarehouse;
      case 'casa':
        return t.inventory.locationHome;
      default:
        return location;
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label htmlFor="categoria">{t.inventory.category} *</Label>
        <Popover open={openCategoryCombobox} onOpenChange={setOpenCategoryCombobox}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={openCategoryCombobox}
              className="w-full justify-between"
              type="button"
            >
              {selectedCategoryName || t.inventory.selectCategory}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0" align="start">
            <Command>
              <CommandInput placeholder={t.filters.searchByName} />
              <CommandList>
                <CommandEmpty>{t.inventory.noCategoriesFound}</CommandEmpty>
                <CommandGroup>
                  {categorias.map((categoria) => (
                    <CommandItem
                      key={categoria.categoria_id}
                      value={categoria.categoria_nombre}
                      onSelect={() => {
                        setFormData({ ...formData, categoria_id: categoria.categoria_id.toString() });
                        setOpenCategoryCombobox(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          formData.categoria_id === categoria.categoria_id.toString() ? "opacity-100" : "opacity-0"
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

      <div>
        <Label htmlFor="producto_nombre">{t.inventory.productName} *</Label>
        <Input
          id="producto_nombre"
          value={formData.producto_nombre}
          onChange={(e) => setFormData({ ...formData, producto_nombre: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="descripcion">{t.common.description}</Label>
        <Textarea
          id="descripcion"
          value={formData.descripcion}
          onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="codigo_producto">{t.inventory.productCode} *</Label>
          <Input
            id="codigo_producto"
            value={formData.codigo_producto}
            onChange={(e) => setFormData({ ...formData, codigo_producto: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="lote">{t.inventory.batch} *</Label>
          <Input
            id="lote"
            value={formData.lote}
            onChange={(e) => setFormData({ ...formData, lote: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="precio">{t.inventory.price}</Label>
          <Input
            id="precio"
            type="number"
            step="0.01"
            min="0"
            value={formData.precio}
            onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="ubicacion">{t.table.location} *</Label>
          <Select 
            value={formData.ubicacion} 
            onValueChange={(value) => setFormData({ ...formData, ubicacion: value })}
            required
          >
            <SelectTrigger>
              <SelectValue placeholder={t.inventory.selectLocation} />
            </SelectTrigger>
            <SelectContent>
              {LOCATIONS.map((location) => (
                <SelectItem key={location} value={location}>
                  {getLocationLabel(location)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="stock_actual">{t.inventory.currentStock} *</Label>
          <Input
            id="stock_actual"
            type="number"
            min="0"
            value={formData.stock_actual}
            onChange={(e) => setFormData({ ...formData, stock_actual: e.target.value })}
            required
          />
        </div>

        <div>
          <Label htmlFor="stock_minimo">{t.inventory.minimumStock}</Label>
          <Input
            id="stock_minimo"
            type="number"
            min="0"
            value={formData.stock_minimo}
            onChange={(e) => setFormData({ ...formData, stock_minimo: e.target.value })}
          />
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {editingProduct ? t.common.update : t.common.create} {t.inventory.product}
        </Button>
      </div>
    </form>
  );
};
