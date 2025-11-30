
from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class Tecnico(Base):
    __tablename__ = "tecnicos"
    __table_args__ = {"schema": "public"}
    
    tecnico_id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("public.usuarios.usuario_id"), nullable=True)
    tec_nombre = Column(String, nullable=False)
    tec_cedula = Column(String, unique=True, nullable=False)
    tec_telefono = Column(String)
    tec_email = Column(String)
    tec_especialidad = Column(String)
    tec_activo = Column(Boolean, default=True)
    fecha_creacion = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    usuario = relationship("Usuario")
