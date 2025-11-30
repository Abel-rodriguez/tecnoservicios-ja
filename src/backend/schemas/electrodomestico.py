
from pydantic import BaseModel
from typing import Optional

class ElectrodomesticoBase(BaseModel):
    cliente_id: int
    elec_nombre_obj: str
    elec_falla: Optional[str] = None
    elec_ubicacion: Optional[str] = None

class ElectrodomesticoCreate(ElectrodomesticoBase):
    pass

class ElectrodomesticoUpdate(BaseModel):
    elec_nombre_obj: Optional[str] = None
    elec_falla: Optional[str] = None
    elec_ubicacion: Optional[str] = None
    modelo: Optional[str] = None
    numero_serie: Optional[str] = None
    año_fabricacion: Optional[int] = None

class Electrodomestico(ElectrodomesticoBase):
    elec_id: int
    
    class Config:
        orm_mode = True
