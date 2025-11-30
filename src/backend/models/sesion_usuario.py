
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class SesionUsuario(Base):
    __tablename__ = "sesiones_usuario"
    __table_args__ = {"schema": "public"}
    
    sesion_id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("public.usuarios.usuario_id"))
    token_sesion = Column(String)
    ip_address = Column(String)
    user_agent = Column(Text)
    fecha_inicio = Column(DateTime(timezone=True), server_default=func.now())
    fecha_fin = Column(DateTime(timezone=True))
    activa = Column(Boolean, default=True)
    
    # Relaciones
    usuario = relationship("Usuario", back_populates="sesiones")
