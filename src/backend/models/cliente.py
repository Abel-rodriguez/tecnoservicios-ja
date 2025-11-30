
from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class Cliente(Base):
    __tablename__ = "cliente"
    __table_args__ = {"schema": "nor"}
    
    cliente_id = Column(Integer, primary_key=True, index=True)
    cli_nombre = Column(String, nullable=False)
    cli_cedula = Column(Integer, nullable=False)
    cli_telefono = Column(String, nullable=False)
    cli_telefono2 = Column(String)
    cli_fecha_registro = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    electrodomesticos = relationship("Electrodomestico", back_populates="cliente")
    reparaciones = relationship("Reparacion", back_populates="cliente")
