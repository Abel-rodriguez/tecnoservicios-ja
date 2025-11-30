
from sqlalchemy import Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class Ticket(Base):
    __tablename__ = "ticket"
    
    tic_id = Column(Integer, primary_key=True, index=True)
    cliente_id = Column(Integer, ForeignKey("cliente.cliente_id"), nullable=False)
    rep_id = Column(Integer, ForeignKey("reparacion.rep_id"), nullable=False)
    tic_note = Column(Text)
    tic_fecha = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    cliente = relationship("Cliente", foreign_keys=[cliente_id])
    reparacion = relationship("Reparacion", foreign_keys=[rep_id])
    ticket_electrodomesticos = relationship("TicketElectrodomestico", back_populates="ticket", cascade="all, delete-orphan")
