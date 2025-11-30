
import React, { useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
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
import { useClientes } from '@/hooks/useApi';

interface ClientSearchProps {
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function ClientSearch({ 
  value, 
  onValueChange, 
  placeholder = "Buscar cliente...",
  disabled = false 
}: ClientSearchProps) {
  const [open, setOpen] = useState(false);
  const { data: clients = [], isLoading } = useClientes();

  const selectedClient = clients.find((client: any) => 
    client.cliente_id.toString() === value
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
          disabled={disabled || isLoading}
        >
          {selectedClient ? (
            <span className="truncate">
              {selectedClient.cli_nombre} - {selectedClient.cli_cedula}
            </span>
          ) : (
            <span className="text-muted-foreground">
              {isLoading ? "Cargando..." : placeholder}
            </span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput placeholder="Buscar por nombre o cédula..." />
          <CommandList>
            <CommandEmpty>No se encontraron clientes.</CommandEmpty>
            <CommandGroup>
              {clients.map((client: any) => (
                <CommandItem
                  key={client.cliente_id}
                  value={`${client.cli_nombre} ${client.cli_cedula}`}
                  onSelect={() => {
                    onValueChange(client.cliente_id.toString());
                    setOpen(false);
                  }}
                  className="flex items-center gap-2"
                >
                  <Check
                    className={cn(
                      "h-4 w-4",
                      value === client.cliente_id.toString() 
                        ? "opacity-100" 
                        : "opacity-0"
                    )}
                  />
                  <div className="flex flex-col">
                    <span className="font-medium">{client.cli_nombre}</span>
                    <span className="text-sm text-muted-foreground">
                      Cédula: {client.cli_cedula} • Tel: {client.cli_telefono}
                    </span>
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
