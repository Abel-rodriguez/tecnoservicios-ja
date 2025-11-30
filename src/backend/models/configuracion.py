
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from sqlalchemy.sql import func
from .base import Base

class ConfiguracionSistema(Base):
    __tablename__ = "configuracion_sistema"
    __table_args__ = {"schema": "public"}
    
    config_id = Column(Integer, primary_key=True, index=True)
    nombre_empresa = Column(String, nullable=False, default="Tecnoservicios J.A.")
    nombre_sistema = Column(String, default="TecnoServicios")
    ruc = Column(String)
    direccion = Column(String)
    telefono = Column(String)
    email = Column(String)
    logo_url = Column(String)
    # Configuración WhatsApp
    whatsapp_token = Column(String)
    whatsapp_phone_id = Column(String)
    whatsapp_enabled = Column(Boolean, default=False)
    ultima_actualizacion = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
