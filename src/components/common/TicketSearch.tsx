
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
import { useTicketsSupabase } from '@/hooks/useTicketsSupabase';

interface TicketSearchProps {
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  onlyCompleted?: boolean;
}

export function TicketSearch({ 
  value, 
  onValueChange, 
  placeholder = "Buscar ticket...",
  disabled = false,
  onlyCompleted = false
}: TicketSearchProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { data: allTickets = [], isLoading } = useTicketsSupabase();

  // Filter tickets based on onlyCompleted prop
  // For deliveries, show only tickets that have completed repairs for their appliances
  // and that have appliances pending delivery or payment
  const filteredTickets = onlyCompleted 
    ? allTickets.filter((ticket: any) => {
        // Must have electrodomesticos
        if (!ticket.electrodomesticos || ticket.electrodomesticos.length === 0) {
          return false;
        }
        
        // Must have repairs in reparacion_detalle for at least one appliance
        if (!ticket.repairs || ticket.repairs.length === 0) {
          return false;
        }
        
        // At least one appliance must have a completed repair and be pending delivery
        const hasAppliancePendingDelivery = ticket.electrodomesticos.some((elec: any) => {
          // Check if appliance has a repair completed
          const hasRepair = ticket.repairs.some((repair: any) => 
            repair.elec_id === elec.elec_id && repair.fecha_reparacion
          );
          
          if (!hasRepair) return false;
          
          // Check if appliance is not yet delivered or not fully paid
          // This will be checked more thoroughly in the form component
          return true;
        });
        
        return hasAppliancePendingDelivery;
      })
    : allTickets;

  // Apply search filter and limit to 20 results
  const tickets = searchTerm 
    ? filteredTickets.filter((ticket: any) => {
        const searchLower = searchTerm.toLowerCase();
        const matchesTicketId = ticket.tic_id.toString().includes(searchLower);
        const matchesClientName = ticket.cliente?.cli_nombre?.toLowerCase().includes(searchLower);
        const matchesClientCedula = ticket.cliente?.cli_cedula?.toString().includes(searchLower);
        return matchesTicketId || matchesClientName || matchesClientCedula;
      }).slice(0, 20)
    : filteredTickets.slice(0, 20);

  const selectedTicket = tickets.find((ticket: any) => 
    ticket.tic_id.toString() === value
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
          {selectedTicket ? (
            <span className="truncate">
              Ticket #{selectedTicket.tic_id} - {selectedTicket.cliente?.cli_nombre}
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
          <CommandInput 
            placeholder="Buscar por número de ticket o cliente..." 
            value={searchTerm}
            onValueChange={setSearchTerm}
          />
          <CommandList>
            <CommandEmpty>No se encontraron tickets.</CommandEmpty>
            <CommandGroup>
              {tickets.map((ticket: any) => (
                <CommandItem
                  key={ticket.tic_id}
                  value={`${ticket.tic_id} ${ticket.cliente?.cli_nombre}`}
                  onSelect={() => {
                    onValueChange(ticket.tic_id.toString());
                    setOpen(false);
                  }}
                  className="flex items-center gap-2"
                >
                  <Check
                    className={cn(
                      "h-4 w-4",
                      value === ticket.tic_id.toString() 
                        ? "opacity-100" 
                        : "opacity-0"
                    )}
                  />
                  <div className="flex flex-col">
                    <span className="font-medium">
                      Ticket #{ticket.tic_id} - {ticket.cliente?.cli_nombre}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {ticket.electrodomesticos && ticket.electrodomesticos.length > 0 
                        ? `${ticket.electrodomesticos.length} electrodoméstico(s)`
                        : ticket.electrodomestico?.elec_nombre_obj} 
                      {ticket.reparacion?.rep_falla_ec && ` • ${ticket.reparacion.rep_falla_ec}`}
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
