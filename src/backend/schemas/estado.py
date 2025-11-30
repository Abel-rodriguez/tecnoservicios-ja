
from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class EstadoRepBase(BaseModel):
    est_rep_estado: str

class EstadoRepCreate(EstadoRepBase):
    pass

class EstadoRepUpdate(EstadoRepBase):
    pass

class EstadoRep(EstadoRepBase):
    est_rep_id: int
    
    class Config:
        orm_mode = True
        from_attributes = True

class ReparacionEstadoBase(BaseModel):
    rep_id: int
    est_rep_id: int

class ReparacionEstadoCreate(BaseModel):
    est_rep_id: int

class ReparacionEstadoUpdate(BaseModel):
    est_rep_id: Optional[int] = None

class ReparacionEstado(ReparacionEstadoBase):
    fecha_cambio: datetime
    
    class Config:
        orm_mode = True
        from_attributes = True
