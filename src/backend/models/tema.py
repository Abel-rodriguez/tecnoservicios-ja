
from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from .base import Base

class Temas(Base):
    __tablename__ = "temas"
    __table_args__ = {"schema": "nor"}
    
    tema_id = Column(Integer, primary_key=True, index=True)
    tema_nombre = Column(String(50), nullable=False)
    tema_valor = Column(String(20), nullable=False)
    
    # Relaciones
    preferencias = relationship("PreferenciasUsuario", back_populates="tema")

class Paletas(Base):
    __tablename__ = "paletas"
    __table_args__ = {"schema": "nor"}
    
    paleta_id = Column(Integer, primary_key=True, index=True)
    paleta_nombre = Column(String(50), nullable=False)
    paleta_primario = Column(String(20), nullable=False)
    paleta_secundario = Column(String(20), nullable=False)
    paleta_acento = Column(String(20), nullable=False)
    
    # Relaciones
    preferencias = relationship("PreferenciasUsuario", back_populates="paleta")

class Idiomas(Base):
    __tablename__ = "idiomas"
    __table_args__ = {"schema": "nor"}
    
    idioma_id = Column(Integer, primary_key=True, index=True)
    idioma_nombre = Column(String(50), nullable=False)
    idioma_codigo = Column(String(5), nullable=False)
    
    # Relaciones
    preferencias = relationship("PreferenciasUsuario", back_populates="idioma")

class PreferenciasUsuario(Base):
    __tablename__ = "preferencias_usuario"
    __table_args__ = {"schema": "nor"}
    
    pref_id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("nor.usuario.usuario_id"))
    tema_id = Column(Integer, ForeignKey("nor.temas.tema_id"))
    paleta_id = Column(Integer, ForeignKey("nor.paletas.paleta_id"))
    idioma_id = Column(Integer, ForeignKey("nor.idiomas.idioma_id"))
    notificaciones_email = Column(Boolean, default=True)
    
    # Relaciones
    tema = relationship("Temas", back_populates="preferencias")
    paleta = relationship("Paletas", back_populates="preferencias")
    idioma = relationship("Idiomas", back_populates="preferencias")
