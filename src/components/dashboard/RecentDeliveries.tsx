import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, X } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

interface DeliveryData {
  tic_id: number;
  tic_fecha: string;
  cliente?: {
    cli_nombre: string;
    cli_telefono: string;
  };
  ticket_electrodomesticos?: Array<{
    electrodomestico: {
      elec_nombre_obj: string;
      elec_ubicacion?: string;
    };
  }>;
  reparacion?: {
    rep_fecha_fin: string;
  };
}

interface RecentDeliveriesProps {
  deliveriesData: DeliveryData[] | undefined;
  loading: boolean;
  onViewAll: () => void;
}

export const RecentDeliveries: React.FC<RecentDeliveriesProps> = ({ 
  deliveriesData, 
  loading, 
  onViewAll 
}) => {
  const { t } = useI18n();
  const [searchTerm, setSearchTerm] = useState('');
  const [showDoom, setShowDoom] = useState(false);
  const [showFallout, setShowFallout] = useState(false);
  const [showPacMan, setShowPacMan] = useState(false);
  const [showPacManArcade, setShowPacManArcade] = useState(false);

  // Easter eggs
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    const upperValue = value.toUpperCase();
    if (upperValue === 'PLAYDOOM') {
      setShowDoom(true);
    } else if (upperValue === 'PLAYFALLOUT') {
      setShowFallout(true);
    } else if (upperValue === 'PLAYPACMAN') {
      setShowPacMan(true);
    } else if (upperValue === 'PLAYPAC-MAN') {
      setShowPacManArcade(true);
    }
  };

  const filteredDeliveries = useMemo(() => {
    if (!deliveriesData || !searchTerm) return deliveriesData;
    
    const term = searchTerm.toLowerCase();
    return deliveriesData.filter(delivery => {
      const clientName = delivery.cliente?.cli_nombre?.toLowerCase() || '';
      const ticketId = delivery.tic_id.toString();
      const equipmentName = delivery.ticket_electrodomesticos?.[0]?.electrodomestico?.elec_nombre_obj?.toLowerCase() || '';
      
      return clientName.includes(term) || 
             ticketId.includes(term) || 
             equipmentName.includes(term);
    });
  }, [deliveriesData, searchTerm]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return t.table.noData;
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: 'short',
      year: 'numeric'
    });
  };

  if (showDoom) {
    return (
      <Card className="bg-card text-card-foreground border-border">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border">
          <CardTitle className="text-base md:text-lg text-foreground">🎮 DOOM (1993)</CardTitle>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => {
              setShowDoom(false);
              setSearchTerm('');
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-0 relative">
          <iframe
            src="https://archive.org/embed/DoomsharewareEpisode"
            className="w-full h-[600px] border-0 pointer-events-auto"
            title="DOOM 1993"
            allow="autoplay; fullscreen; clipboard-read; clipboard-write; gamepad; cross-origin-isolated"
            allowFullScreen
          />
        </CardContent>
      </Card>
    );
  }

  if (showFallout) {
    return (
      <Card className="bg-card text-card-foreground border-border">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border">
          <CardTitle className="text-base md:text-lg text-foreground">☢️ Fallout (1997)</CardTitle>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => {
              setShowFallout(false);
              setSearchTerm('');
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-0 relative">
          <iframe
            src="https://archive.org/embed/fallout-1.1-update"
            className="w-full h-[600px] border-0 pointer-events-auto"
            title="Fallout 1997"
            allow="autoplay; fullscreen; clipboard-read; clipboard-write; gamepad; cross-origin-isolated"
            allowFullScreen
          />
        </CardContent>
      </Card>
    );
  }

  if (showPacMan) {
    return (
      <Card className="bg-card text-card-foreground border-border">
        <CardHeader className="flex flex-col space-y-2 border-b border-border">
          <div className="flex flex-row items-center justify-between">
            <CardTitle className="text-base md:text-lg text-foreground">👾 PAC-MAN (Atari 2600, 1982)</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowPacMan(false);
                setSearchTerm('');
              }}
              className="hover:bg-accent"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Versión Atari 2600 emulada. Usa flechas, Enter y Espacio para jugar.
          </p>
        </CardHeader>
        <CardContent className="p-0 relative">
          <iframe
            src="https://playclassic.games/games/arcade-atari-2600-games-online/pac-man/play/"
            className="w-full h-[600px] border-0 pointer-events-auto"
            title="PAC-MAN Atari 2600"
            allow="autoplay; fullscreen; clipboard-read; clipboard-write; gamepad; cross-origin-isolated"
            allowFullScreen
          />
        </CardContent>
      </Card>
    );
  }

  if (showPacManArcade) {
    return (
      <Card className="bg-card text-card-foreground border-border">
        <CardHeader className="flex flex-col space-y-2 border-b border-border">
          <div className="flex flex-row items-center justify-between">
            <CardTitle className="text-base md:text-lg text-foreground">👾 PAC-MAN Arcade (MAME, 1980)</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowPacManArcade(false);
                setSearchTerm('');
              }}
              className="hover:bg-accent"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Versión Arcade original emulada con MAME. Controles en pantalla.
          </p>
        </CardHeader>
        <CardContent className="p-0 relative">
          <iframe
            src="https://www.retrogames.cc/embed/9406-pac-man-midway-1.html"
            className="w-full h-[600px] border-0 pointer-events-auto"
            title="PAC-MAN Arcade (MAME)"
            width="600"
            height="450"
            frameBorder="0"
            allowFullScreen
            scrolling="no"
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card text-card-foreground border-border">
      <CardHeader className="flex flex-col space-y-2 md:space-y-0 md:flex-row md:items-center md:justify-between border-b border-border">
        <CardTitle className="text-base md:text-lg text-foreground">
          {t.dashboard.recentDeliveries || 'Entregas Recientes'}
        </CardTitle>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t.common.search || 'Buscar...'}
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-8 h-9 text-sm"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchTerm('')}
                className="absolute right-1 top-1 h-7 w-7 p-0"
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
          <Button 
            variant="link" 
            className="text-primary hover:text-primary/80 text-sm flex-shrink-0" 
            onClick={onViewAll}
          >
            {t.dashboard.viewAll}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border hover:bg-muted/50">
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm">{t.table.ticket}</TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm">{t.table.client}</TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm hidden md:table-cell">{t.table.equipment}</TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm hidden sm:table-cell">
                  {t.dashboard.deliveryDate || 'Fecha Entrega'}
                </TableHead>
                <TableHead className="text-muted-foreground font-medium text-xs md:text-sm">{t.table.status}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 md:py-8 text-muted-foreground text-sm">
                    {t.table.loading}
                  </TableCell>
                </TableRow>
              ) : !filteredDeliveries || filteredDeliveries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 md:py-8 text-muted-foreground text-sm">
                    {searchTerm ? t.table.noResults : (t.dashboard.noRecentDeliveries || 'No hay entregas recientes')}
                  </TableCell>
                </TableRow>
              ) : (
                filteredDeliveries.slice(0, 5).map((delivery) => {
                  const equipment = delivery.ticket_electrodomesticos?.[0]?.electrodomestico;
                  
                  return (
                    <TableRow key={delivery.tic_id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <TableCell className="font-medium text-foreground text-xs md:text-sm">
                        #{String(delivery.tic_id).padStart(3, '0')}
                      </TableCell>
                      <TableCell className="text-foreground text-xs md:text-sm">
                        <div className="truncate max-w-[120px] md:max-w-none">
                          {delivery.cliente?.cli_nombre || t.table.noData}
                        </div>
                      </TableCell>
                      <TableCell className="text-foreground text-xs md:text-sm hidden md:table-cell">
                        <div className="truncate max-w-[150px]">
                          {equipment?.elec_nombre_obj || t.table.noData}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs md:text-sm hidden sm:table-cell">
                        {formatDate(delivery.reparacion?.rep_fecha_fin || delivery.tic_fecha)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-xs bg-green-500/10 text-green-700 dark:text-green-400">
                          {t.status.delivered || 'Entregado'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentDeliveries;
