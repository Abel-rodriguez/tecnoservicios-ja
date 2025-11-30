
from pydantic import BaseModel
from typing import Optional

class ConfiguracionBase(BaseModel):
    idioma: Optional[str] = "es"
    tema: Optional[str] = "light"
    notificaciones_email: Optional[bool] = True

class ConfiguracionCreate(ConfiguracionBase):
    usuario_id: int

class ConfiguracionUpdate(ConfiguracionBase):
    pass

class Configuracion(ConfiguracionBase):
    config_id: int
    usuario_id: int
    
    class Config:
        orm_mode = True
