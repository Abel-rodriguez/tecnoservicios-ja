
from pydantic import BaseModel, EmailStr, Field, validator
from typing import List, Optional, Any, Dict
from datetime import datetime
import enum

# Esquemas para Cliente
class ClienteBase(BaseModel):
    cli_nombre: str
    cli_cedula: int
    cli_telefono: str
    cli_telefono2: Optional[str] = None

class ClienteCreate(ClienteBase):
    pass

class Cliente(ClienteBase):
    cliente_id: int
    cli_fecha_registro: datetime
    
    class Config:
        orm_mode = True

# Esquemas para Electrodoméstico (simplificado sin marcas ni tipos)
class ElectrodomesticoBase(BaseModel):
    cliente_id: int
    elec_nombre_obj: str
    elec_falla: Optional[str] = None
    elec_ubicacion: Optional[str] = None
    modelo: Optional[str] = None
    numero_serie: Optional[str] = None
    año_fabricacion: Optional[int] = None

class ElectrodomesticoCreate(ElectrodomesticoBase):
    pass

class Electrodomestico(ElectrodomesticoBase):
    elec_id: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    
    class Config:
        orm_mode = True

# Esquemas para Estado de Reparación
class EstadoRep(BaseModel):
    est_rep_id: int
    est_rep_estado: str
    
    class Config:
        orm_mode = True

# Esquemas para Reparación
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

# Esquema para mostrar información completa de reparación
class ReparacionCompleta(Reparacion):
    electrodomestico: Optional[Electrodomestico] = None
    estado_actual: Optional[EstadoRep] = None
    
    class Config:
        orm_mode = True

# Esquemas para Estado de Reparación
class ReparacionEstadoCreate(BaseModel):
    est_rep_id: int

class ReparacionEstado(BaseModel):
    rep_id: int
    est_rep_id: int
    fecha_cambio: datetime
    
    class Config:
        orm_mode = True

# Esquemas para Ticket
class TicketBase(BaseModel):
    cliente_id: int
    elec_id: int
    rep_id: int
    tic_note: Optional[str] = None

class TicketCreate(TicketBase):
    pass

class Ticket(TicketBase):
    tic_id: int
    tic_fecha: datetime
    
    class Config:
        orm_mode = True

# Esquemas para autenticación y usuarios (simplificado)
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

# Esquemas para autenticación
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
    rol: Optional[str] = None

class Login(BaseModel):
    username: str
    password: str

# Esquemas para configuración de usuario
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

# Esquemas para configuración del sistema
class ConfiguracionSistemaBase(BaseModel):
    nombre_empresa: str = "Tecnoservicios J.A."
    ruc: Optional[str] = None
    direccion: Optional[str] = None
    telefono: Optional[str] = None
    email: Optional[EmailStr] = None
    logo_url: Optional[str] = None

class ConfiguracionSistemaUpdate(ConfiguracionSistemaBase):
    pass

class ConfiguracionSistema(ConfiguracionSistemaBase):
    config_id: int
    ultima_actualizacion: datetime
    
    class Config:
        orm_mode = True

# Esquemas para temas y paletas (sin técnicos)
class TemaBase(BaseModel):
    tema_nombre: str
    tema_valor: str

class Tema(TemaBase):
    tema_id: int
    
    class Config:
        orm_mode = True

class PaletaBase(BaseModel):
    paleta_nombre: str
    paleta_primario: str
    paleta_secundario: str
    paleta_acento: str

class Paleta(PaletaBase):
    paleta_id: int
    
    class Config:
        orm_mode = True

class IdiomaBase(BaseModel):
    idioma_nombre: str
    idioma_codigo: str

class Idioma(IdiomaBase):
    idioma_id: int
    
    class Config:
        orm_mode = True

class PreferenciasUsuarioBase(BaseModel):
    usuario_id: int
    tema_id: Optional[int] = None
    paleta_id: Optional[int] = None
    idioma_id: Optional[int] = 1
    notificaciones_email: Optional[bool] = True

class PreferenciasUsuario(PreferenciasUsuarioBase):
    pref_id: int
    
    class Config:
        orm_mode = True
