
import React, { useState } from 'react';
import { Check, ChevronsUpDown, Wrench, AlertTriangle } from 'lucide-react';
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
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useRepairValidation } from '@/hooks/useRepairValidation';

interface ElectrodomesticoSearchProps {
  ticketId?: number;
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  onValidationChange?: (hasActiveRepair: boolean, repairDetails?: any) => void;
}

export function ElectrodomesticoSearch({ 
  ticketId,
  value, 
  onValueChange, 
  placeholder = "Seleccionar electrodoméstico...",
  disabled = false,
  onValidationChange
}: ElectrodomesticoSearchProps) {
  const [open, setOpen] = useState(false);
  
  // Get appliances associated with the specific ticket
  const { data: electrodomesticos = [], isLoading } = useQuery({
    queryKey: ['ticket_electrodomesticos', ticketId],
    queryFn: async () => {
      if (!ticketId) return [];
      
      console.log('🔍 Fetching appliances for ticket:', ticketId);
      
      const { data, error } = await supabase
        .from('ticket_electrodomestico')
        .select(`
          elec_id,
          electrodomesticos (
            elec_id,
            elec_nombre_obj,
            elec_falla,
            elec_ubicacion,
            modelo
          )
        `)
        .eq('ticket_id', ticketId);
      
      if (error) {
        console.error('❌ Error fetching ticket appliances:', error);
        throw error;
      }
      
      // Transform the data to get the appliances directly
      const appliances = data?.map(item => item.electrodomesticos).filter(Boolean) || [];
      console.log('✅ Ticket appliances loaded:', appliances.length);
      
      return appliances;
    },
    enabled: !!ticketId
  });

  const selectedElectrodomestico = electrodomesticos.find((electro: any) => 
    electro.elec_id.toString() === value
  );

  // Validate selected appliance for existing repairs
  const { data: validationResult } = useRepairValidation(
    selectedElectrodomestico?.elec_id,
    ticketId
  );

  // Notify parent component about validation changes
  React.useEffect(() => {
    if (onValidationChange && validationResult) {
      onValidationChange(
        validationResult.hasActiveRepair,
        validationResult.repairDetails
      );
    }
  }, [validationResult, onValidationChange]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between text-left font-normal"
          disabled={disabled || isLoading || !ticketId}
        >
          {selectedElectrodomestico ? (
            <div className="flex items-center gap-2 truncate">
              <Wrench className="h-4 w-4 text-muted-foreground" />
              <div className="flex flex-col">
                <span className="font-medium">{selectedElectrodomestico.elec_nombre_obj}</span>
                {selectedElectrodomestico.elec_ubicacion && (
                  <span className="text-xs text-muted-foreground">
                    {selectedElectrodomestico.elec_ubicacion}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <span className="text-muted-foreground">
              {!ticketId ? "Seleccione un ticket primero" : 
               isLoading ? "Cargando electrodomésticos..." : placeholder}
            </span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput placeholder="Buscar electrodoméstico..." />
          <CommandList>
            <CommandEmpty>No se encontraron electrodomésticos asociados a este ticket.</CommandEmpty>
            <CommandGroup>
              {electrodomesticos.map((electro: any) => {
                const hasActiveRepair = false; // This would need to be checked per appliance
                return (
                  <CommandItem
                    key={electro.elec_id}
                    value={`${electro.elec_nombre_obj} ${electro.elec_ubicacion || ''}`}
                    onSelect={() => {
                      onValueChange(electro.elec_id.toString());
                      setOpen(false);
                    }}
                    className="flex items-center gap-2"
                  >
                    <Check
                      className={cn(
                        "h-4 w-4",
                        value === electro.elec_id.toString() 
                          ? "opacity-100" 
                          : "opacity-0"
                      )}
                    />
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-blue-500" />
                      {hasActiveRepair && (
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                      )}
                    </div>
                    <div className="flex flex-col flex-1">
                      <span className="font-medium">{electro.elec_nombre_obj}</span>
                      {electro.modelo && (
                        <span className="text-xs text-muted-foreground">
                          Modelo: {electro.modelo}
                        </span>
                      )}
                      {electro.elec_ubicacion && (
                        <span className="text-xs text-muted-foreground">
                          Ubicación: {electro.elec_ubicacion}
                        </span>
                      )}
                      {electro.elec_falla && (
                        <span className="text-xs text-muted-foreground truncate">
                          Falla inicial: {electro.elec_falla}
                        </span>
                      )}
                      {hasActiveRepair && (
                        <span className="text-xs text-amber-600 font-medium">
                          ⚠️ Ya tiene reparación activa
                        </span>
                      )}
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
