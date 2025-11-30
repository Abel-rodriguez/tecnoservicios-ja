
from sqlalchemy import Column, Integer, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class TicketElectrodomestico(Base):
    __tablename__ = "ticket_electrodomestico"
    
    id = Column(Integer, primary_key=True, index=True)
    ticket_id = Column(Integer, ForeignKey("ticket.tic_id"), nullable=False)
    elec_id = Column(Integer, ForeignKey("electrodomesticos.elec_id"), nullable=False)
    fecha_asociacion = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    ticket = relationship("Ticket", back_populates="ticket_electrodomesticos")
    electrodomestico = relationship("Electrodomestico", back_populates="ticket_electrodomesticos")
