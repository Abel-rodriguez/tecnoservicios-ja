
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class EstadoRep(Base):
    __tablename__ = "estado_rep"
    __table_args__ = {"schema": "nor"}
    
    est_rep_id = Column(Integer, primary_key=True, index=True)
    est_rep_estado = Column(String, nullable=False)
    
    # Relaciones
    reparacion_estados = relationship("ReparacionEstado", back_populates="estado")

class ReparacionEstado(Base):
    __tablename__ = "reparacion_estado"
    __table_args__ = {"schema": "nor"}
    
    rep_id = Column(Integer, ForeignKey("nor.reparacion.rep_id"), primary_key=True)
    est_rep_id = Column(Integer, ForeignKey("nor.estado_rep.est_rep_id"), primary_key=True)
    fecha_cambio = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    reparacion = relationship("Reparacion", back_populates="estados")
    estado = relationship("EstadoRep", back_populates="reparacion_estados")
