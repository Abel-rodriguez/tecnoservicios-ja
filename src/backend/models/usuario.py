
from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base

class Usuario(Base):
    __tablename__ = "usuarios"
    __table_args__ = {"schema": "public"}
    
    usuario_id = Column(Integer, primary_key=True, index=True)
    auth_user_id = Column(String, unique=True, nullable=True)  # UUID de auth.users
    username = Column(String, unique=True, nullable=False)
    email = Column(String, unique=True, nullable=False)
    nombre = Column(String, nullable=False)
    apellido = Column(String, nullable=False)
    rol = Column(String, nullable=False)  # admin, tecnico, recepcion
    activo = Column(Boolean, default=True)
    fecha_creacion = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relaciones
    configuracion = relationship("ConfiguracionUsuario", back_populates="usuario", uselist=False)
    notificaciones = relationship("Notificacion", back_populates="usuario")
    sesiones = relationship("SesionUsuario", back_populates="usuario")
