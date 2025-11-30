
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from .electrodomestico import Electrodomestico

class TicketElectrodomesticoBase(BaseModel):
    ticket_id: int
    elec_id: int

class TicketElectrodomesticoCreate(TicketElectrodomesticoBase):
    pass

class TicketElectrodomestico(TicketElectrodomesticoBase):
    id: int
    fecha_asociacion: datetime
    electrodomestico: Optional[Electrodomestico] = None
    
    class Config:
        orm_mode = True
        from_attributes = True
