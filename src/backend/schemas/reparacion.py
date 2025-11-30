
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from .electrodomestico import Electrodomestico
from .estado import EstadoRep

class ReparacionBase(BaseModel):
    cliente_id: int
    elec_id: int
    rep_falla_ec: str

class ReparacionCreate(ReparacionBase):
    pass

class Reparacion(ReparacionBase):
    rep_id: int
    rep_fecha_inicio: datetime
    rep_fecha_fin: Optional[datetime] = None
    
    class Config:
        orm_mode = True

class ReparacionCompleta(Reparacion):
    electrodomestico: Optional[Electrodomestico] = None
    estado_actual: Optional[EstadoRep] = None
    
    class Config:
        orm_mode = True
