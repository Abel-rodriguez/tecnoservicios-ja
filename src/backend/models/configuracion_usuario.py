
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class ConfiguracionUsuario(Base):
    __tablename__ = "configuracion_usuario"
    __table_args__ = {"schema": "public"}
    
    config_id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("public.usuarios.usuario_id"), unique=True)
    idioma = Column(String, default="es")
    tema = Column(String, default="light")
    notificaciones_email = Column(Boolean, default=True)
    fecha_actualizacion = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    
    # Relaciones
    usuario = relationship("Usuario", back_populates="configuracion")
