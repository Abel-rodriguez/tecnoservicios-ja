
import React, { useState } from 'react';
import { Check, ChevronsUpDown, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useProductosSimplificados } from '@/hooks/useSimplifiedApi';

interface ProductSearchProps {
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function ProductSearch({ 
  value, 
  onValueChange, 
  placeholder = "Buscar producto del inventario...",
  disabled = false 
}: ProductSearchProps) {
  const [open, setOpen] = useState(false);
  const { data: productos = [], isLoading } = useProductosSimplificados();

  const productosDisponibles = productos.filter((producto: any) => 
    producto.stock_actual > 0 && producto.activo
  );

  const selectedProduct = productosDisponibles.find((producto: any) => 
    producto.producto_id.toString() === value
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between text-left font-normal"
          disabled={disabled || isLoading}
        >
          {selectedProduct ? (
            <div className="flex items-center gap-2 truncate">
              <Package className="h-4 w-4 text-emerald-500" />
              <div className="flex flex-col">
                <span className="font-medium">{selectedProduct.producto_nombre}</span>
                <span className="text-xs text-muted-foreground">
                  📦 Stock: {selectedProduct.stock_actual} | 💰 ${selectedProduct.precio}
                  {selectedProduct.ubicacion && ` | 📍 ${selectedProduct.ubicacion}`}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {isLoading ? "Cargando productos..." : placeholder}
              </span>
            </div>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput placeholder="Buscar por nombre del producto..." />
          <CommandList>
            <CommandEmpty>No se encontraron productos disponibles.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                value="none"
                onSelect={() => {
                  onValueChange("none");
                  setOpen(false);
                }}
                className="flex items-center gap-2"
              >
                <Check
                  className={cn(
                    "h-4 w-4",
                    value === "none" ? "opacity-100" : "opacity-0"
                  )}
                />
                <span className="italic text-muted-foreground">Sin producto</span>
              </CommandItem>
              {productosDisponibles.map((producto: any) => (
                <CommandItem
                  key={producto.producto_id}
                  value={`${producto.producto_nombre} ${producto.descripcion || ''}`}
                  onSelect={() => {
                    onValueChange(producto.producto_id.toString());
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Check
                    className={cn(
                      "h-4 w-4 shrink-0",
                      value === producto.producto_id.toString() 
                        ? "opacity-100" 
                        : "opacity-0"
                    )}
                  />
                  <Package className="h-4 w-4 shrink-0 text-blue-500" />
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="font-medium truncate">{producto.producto_nombre}</span>
                    <div className="flex justify-between gap-2 text-xs text-muted-foreground">
                      <span className="shrink-0">📦 Stock: {producto.stock_actual}</span>
                      <span className="shrink-0">💰 ${producto.precio}</span>
                    </div>
                    {producto.ubicacion && (
                      <span className="text-xs text-emerald-600 truncate">
                        📍 {producto.ubicacion}
                      </span>
                    )}
                    {producto.descripcion && (
                      <span className="text-xs text-muted-foreground truncate">
                        {producto.descripcion}
                      </span>
                    )}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
