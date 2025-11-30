
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from .base import Base

class Idioma(Base):
    __tablename__ = "idiomas"
    __table_args__ = {"schema": "public"}
    
    idioma_id = Column(Integer, primary_key=True, index=True)
    idioma_nombre = Column(String, nullable=False)
    idioma_codigo = Column(String, unique=True, nullable=False)
    
    # Relaciones
    preferencias = relationship("PreferenciasUsuario", back_populates="idioma")
