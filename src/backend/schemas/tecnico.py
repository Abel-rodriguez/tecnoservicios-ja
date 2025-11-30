
from pydantic import BaseModel, EmailStr
from typing import Optional

class TecnicoBase(BaseModel):
    usuario_id: Optional[int] = None
    tec_nombre: str
    tec_cedula: str
    tec_telefono: Optional[str] = None
    tec_email: Optional[EmailStr] = None
    tec_especialidad: Optional[str] = None
    tec_activo: bool = True

class TecnicoCreate(TecnicoBase):
    pass

class TecnicoUpdate(BaseModel):
    usuario_id: Optional[int] = None
    tec_nombre: Optional[str] = None
    tec_cedula: Optional[str] = None
    tec_telefono: Optional[str] = None
    tec_email: Optional[EmailStr] = None
    tec_especialidad: Optional[str] = None
    tec_activo: Optional[bool] = None

class Tecnico(TecnicoBase):
    tecnico_id: int
    
    class Config:
        orm_mode = True
