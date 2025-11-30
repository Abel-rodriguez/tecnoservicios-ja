
from pydantic import BaseModel, Field, validator
from typing import Optional
from datetime import datetime

class ClienteBase(BaseModel):
    cli_nombre: str
    cli_cedula: int
    cli_telefono: str
    cli_telefono2: Optional[str] = None

    @validator('cli_cedula')
    def validate_cedula(cls, v):
        if v <= 0:
            raise ValueError('La cédula debe ser un número positivo')
        if len(str(v)) < 7:
            raise ValueError('La cédula debe tener al menos 7 dígitos')
        if len(str(v)) > 8:
            raise ValueError('La cédula no debe tener más de 8 dígitos')
        return v

    @validator('cli_telefono')
    def validate_telefono(cls, v):
        if len(v) < 11:
            raise ValueError('El teléfono debe tener al menos 11 dígitos')
        if len(v) > 12:
            raise ValueError('El teléfono no debe exceder 12 dígitos')
        return v

class ClienteCreate(ClienteBase):
    pass

class ClienteUpdate(BaseModel):
    cli_nombre: Optional[str] = None
    cli_cedula: Optional[int] = None
    cli_telefono: Optional[str] = None
    cli_telefono2: Optional[str] = None

    @validator('cli_cedula')
    def validate_cedula(cls, v):
        if v is not None:
            if v <= 0:
                raise ValueError('La cédula debe ser un número positivo')
            if len(str(v)) < 7:
                raise ValueError('La cédula debe tener al menos 7 dígitos')
            if len(str(v)) > 8:
                raise ValueError('La cédula no debe tener más de 8 dígitos')
        return v

class Cliente(ClienteBase):
    cliente_id: int
    cli_fecha_registro: datetime
    
    class Config:
        orm_mode = True
        from_attributes = True
