
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from .cliente import Cliente
from .reparacion import Reparacion
from .electrodomestico import Electrodomestico

class TicketBase(BaseModel):
    cliente_id: int
    rep_id: int
    tic_note: Optional[str] = None

class TicketCreate(TicketBase):
    electrodomestico_ids: List[int] = Field(..., description="Lista de IDs de electrodomésticos asociados al ticket")

class TicketUpdate(BaseModel):
    cliente_id: Optional[int] = None
    rep_id: Optional[int] = None
    tic_note: Optional[str] = None
    electrodomestico_ids: Optional[List[int]] = None

class Ticket(TicketBase):
    tic_id: int
    tic_fecha: datetime
    
    # Relaciones incluidas
    cliente: Optional[Cliente] = None
    reparacion: Optional[Reparacion] = None
    electrodomesticos: List[Electrodomestico] = []
    
    class Config:
        orm_mode = True
        from_attributes = True
