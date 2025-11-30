
from pydantic import BaseModel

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
    tema_id: int
    paleta_id: int
    idioma_id: int
    notificaciones_email: bool = True
    
class PreferenciasUsuario(PreferenciasUsuarioBase):
    pref_id: int
    
    class Config:
        orm_mode = True
