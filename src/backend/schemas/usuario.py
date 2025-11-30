
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
import enum

class RolUsuario(str, enum.Enum):
    admin = "admin"
    tecnico = "tecnico"
    recepcion = "recepcion"

class UsuarioBase(BaseModel):
    username: str
    email: EmailStr
    nombre: str
    apellido: str
    rol: RolUsuario

class UsuarioCreate(UsuarioBase):
    password: str

class UsuarioUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    nombre: Optional[str] = None
    apellido: Optional[str] = None
    rol: Optional[RolUsuario] = None
    activo: Optional[bool] = None

class UsuarioChangePassword(BaseModel):
    password_actual: str
    password_nueva: str

class Usuario(UsuarioBase):
    usuario_id: int
    activo: bool
    fecha_creacion: datetime
    
    class Config:
        orm_mode = True
