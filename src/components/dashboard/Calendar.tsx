import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Plus, X, Calendar as CalendarIcon } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface CalendarProps {
  currentDate: Date;
  selectedDay: number;
  onSelectDay: (day: number) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ 
  currentDate,
  selectedDay,
  onSelectDay
}) => {
  const { t } = useI18n();
  const [showEventDialog, setShowEventDialog] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', description: '', time: '' });
  const [currentMonth, setCurrentMonth] = useState(currentDate);
  
  const { events, holidays, isLoading, addEvent, deleteEvent, countryCode } = useCalendarEvents(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );
  
  const dayNames = [
    t.dashboard.monday,
    t.dashboard.tuesday,
    t.dashboard.wednesday,
    t.dashboard.thursday,
    t.dashboard.friday,
    t.dashboard.saturday,
    t.dashboard.sunday
  ];
  
  // Navegación de meses
  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Get days in current month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1; // Convertir a formato Lunes = 0
  };

  const daysInMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const firstDayOffset = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Get events for selected day
  const getEventsForDay = (day: number) => {
    const dateStr = format(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day), 'yyyy-MM-dd');
    return events.filter(e => e.fecha === dateStr);
  };

  // Get holidays for day
  const getHolidaysForDay = (day: number) => {
    const dateStr = format(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day), 'yyyy-MM-dd');
    return holidays.filter(h => h.fecha === dateStr);
  };

  const dayEvents = getEventsForDay(selectedDay);
  const dayHolidays = getHolidaysForDay(selectedDay);

  // Handle add event
  const handleAddEvent = () => {
    if (!newEvent.title.trim()) {
      return;
    }

    const fecha = format(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), selectedDay),
      'yyyy-MM-dd'
    );

    addEvent({
      fecha,
      titulo: newEvent.title.trim(),
      descripcion: newEvent.description.trim() || undefined,
      hora: newEvent.time.trim() || undefined,
      tipo: 'personal',
    });

    setNewEvent({ title: '', description: '', time: '' });
    setShowEventDialog(false);
  };

  // Check if day has events or holidays
  const hasEvents = (day: number) => {
    return getEventsForDay(day).length > 0 || getHolidaysForDay(day).length > 0;
  };

  const isHoliday = (day: number) => {
    return getHolidaysForDay(day).length > 0;
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex flex-col">
          <CardTitle className="text-base">{t.dashboard.calendar}</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            {format(currentMonth, 'MMMM yyyy', { locale: es })}
            {countryCode && <Badge variant="outline" className="ml-2 text-xs">{countryCode}</Badge>}
          </p>
        </div>
        <div className="flex space-x-1">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={goToPreviousMonth}
            title={t.dashboard.previousMonth}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={goToNextMonth}
            title={t.dashboard.nextMonth}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Calendar days header */}
        <div className="grid grid-cols-7 mb-2 text-center">
          {dayNames.map((day, index) => (
            <div key={index} className="text-xs font-medium text-muted-foreground">{day}</div>
          ))}
        </div>
        
        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for offset */}
          {Array.from({ length: firstDayOffset }).map((_, i) => (
            <div key={`empty-${i}`} className="h-8 w-8" />
          ))}
          
          {days.map((day) => {
            const hasHoliday = isHoliday(day);
            const hasEvent = hasEvents(day);
            
            return (
              <Button
                key={day}
                variant="ghost"
                className={`h-8 w-8 p-0 relative ${
                  selectedDay === day && currentMonth.getMonth() === currentDate.getMonth()
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                    : hasHoliday 
                    ? 'text-red-500 font-semibold hover:bg-red-50' 
                    : ''
                }`}
                onClick={() => onSelectDay(day)}
                title={`${t.dashboard.selectDate} ${day}`}
                disabled={isLoading}
              >
                {day}
                {hasEvent && (
                  <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                    hasHoliday ? 'bg-red-500' : 'bg-primary'
                  }`} />
                )}
              </Button>
            );
          })}
        </div>
        
        {/* Events and holidays section */}
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">
              {selectedDay ? `${t.dashboard.eventsForDay} ${selectedDay}` : t.dashboard.selectDay}
            </p>
            {selectedDay && (
              <Button size="sm" variant="outline" onClick={() => setShowEventDialog(true)}>
                <Plus className="h-3 w-3 mr-1" />
                {t.dashboard.event}
              </Button>
            )}
          </div>

          {/* Días festivos */}
          {dayHolidays.length > 0 && (
            <div className="space-y-2">
              {dayHolidays.map(holiday => (
                <div key={holiday.festivo_id} className="p-2 bg-red-50 border border-red-200 rounded-lg text-xs">
                  <div className="flex items-start gap-2">
                    <CalendarIcon className="h-3 w-3 text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-red-700">{holiday.nombre}</p>
                      <p className="text-red-600 text-[10px] mt-0.5">
                        {holiday.tipo === 'festivo' ? `🎉 ${t.dashboard.holiday}` : `🏦 ${t.dashboard.bankingDay}`}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Eventos del usuario */}
          {dayEvents.length === 0 && dayHolidays.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-2">
              {selectedDay ? t.dashboard.noEventsToday : t.dashboard.selectDay}
            </p>
          ) : dayEvents.length > 0 ? (
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {dayEvents.map(event => (
                <div key={event.evento_id} className="p-2 bg-muted rounded-lg text-xs space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{event.titulo}</p>
                      {event.hora && (
                        <p className="text-muted-foreground">{event.hora}</p>
                      )}
                      {event.descripcion && (
                        <p className="text-muted-foreground line-clamp-2 mt-1">{event.descripcion}</p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0 flex-shrink-0"
                      onClick={() => deleteEvent(event.evento_id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>


        {/* Add Event Dialog */}
        <Dialog open={showEventDialog} onOpenChange={setShowEventDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.dashboard.addEventDay} {selectedDay}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">{t.dashboard.eventTitle} *</Label>
                <Input
                  id="title"
                  placeholder={t.dashboard.eventExample}
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">{t.dashboard.eventTime}</Label>
                <Input
                  id="time"
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">{t.dashboard.eventDescription}</Label>
                <Textarea
                  id="description"
                  placeholder={t.dashboard.eventDetails}
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowEventDialog(false)}>
                  {t.common.cancel}
                </Button>
                <Button onClick={handleAddEvent}>
                  {t.dashboard.addEvent}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default Calendar;
