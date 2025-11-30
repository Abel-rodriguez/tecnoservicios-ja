
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class Auditoria(Base):
    __tablename__ = "auditoria"
    __table_args__ = {"schema": "public"}
    
    auditoria_id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("public.usuarios.usuario_id"))
    tabla_afectada = Column(String, nullable=False)
    accion = Column(String, nullable=False)  # INSERT, UPDATE, DELETE
    registro_id = Column(Integer)
    valores_anteriores = Column(JSON)
    valores_nuevos = Column(JSON)
    fecha_accion = Column(DateTime(timezone=True), server_default=func.now())
    ip_usuario = Column(String)
    user_agent = Column(Text)
    
    # Relaciones
    usuario = relationship("Usuario")
