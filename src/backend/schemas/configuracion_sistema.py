
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class ConfiguracionSistemaBase(BaseModel):
    nombre_empresa: str = "Tecnoservicios J.A."
    nombre_sistema: Optional[str] = "TecnoServicios"
    ruc: Optional[str] = None
    direccion: Optional[str] = None
    telefono: Optional[str] = None
    email: Optional[EmailStr] = None
    logo_url: Optional[str] = None
    # Configuración WhatsApp
    whatsapp_token: Optional[str] = None
    whatsapp_phone_id: Optional[str] = None
    whatsapp_enabled: Optional[bool] = False

class ConfiguracionSistemaUpdate(ConfiguracionSistemaBase):
    pass

class ConfiguracionSistema(ConfiguracionSistemaBase):
    config_id: int
    ultima_actualizacion: datetime
    
    class Config:
        orm_mode = True
