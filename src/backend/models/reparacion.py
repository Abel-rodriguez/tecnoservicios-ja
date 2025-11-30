
from sqlalchemy import Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class Reparacion(Base):
    __tablename__ = "reparacion"
    
    rep_id = Column(Integer, primary_key=True, index=True)
    cliente_id = Column(Integer, ForeignKey("cliente.cliente_id"))
    elec_id = Column(Integer, ForeignKey("electrodomesticos.elec_id"))
    rep_falla_ec = Column(Text, nullable=False)
    rep_fecha_inicio = Column(DateTime(timezone=True), server_default=func.now())
    rep_fecha_fin = Column(DateTime(timezone=True))
    
    # Relaciones
    cliente = relationship("Cliente", back_populates="reparaciones")
    electrodomestico = relationship("Electrodomestico", back_populates="reparaciones")
    estados = relationship("ReparacionEstado", back_populates="reparacion")
    tickets = relationship("Ticket", back_populates="reparacion")
