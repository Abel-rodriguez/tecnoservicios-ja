
from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship
from .base import Base

class Electrodomestico(Base):
    __tablename__ = "electrodomesticos"
    
    elec_id = Column(Integer, primary_key=True, index=True)
    cliente_id = Column(Integer, ForeignKey("cliente.cliente_id"))
    elec_nombre_obj = Column(String, nullable=False)
    elec_falla = Column(Text)
    elec_ubicacion = Column(String)
    modelo = Column(String)
    numero_serie = Column(String)
    año_fabricacion = Column(Integer)
    
    # Relaciones
    cliente = relationship("Cliente", back_populates="electrodomesticos")
    reparaciones = relationship("Reparacion", back_populates="electrodomestico")
    ticket_electrodomesticos = relationship("TicketElectrodomestico", back_populates="electrodomestico")
