
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class Notificacion(Base):
    __tablename__ = "notificaciones"
    __table_args__ = {"schema": "public"}
    
    notificacion_id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("public.usuarios.usuario_id"))
    titulo = Column(String, nullable=False)
    mensaje = Column(Text, nullable=False)
    tipo = Column(String, default="info")  # info, warning, error, success
    leida = Column(Boolean, default=False)
    fecha_creacion = Column(DateTime(timezone=True), server_default=func.now())
    fecha_leida = Column(DateTime(timezone=True))
    
    # Relaciones
    usuario = relationship("Usuario", back_populates="notificaciones")
