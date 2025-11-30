
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user, is_admin

router = APIRouter(tags=["Configuración"], prefix="/api")

@router.get("/configuracion", response_model=schemas.ConfiguracionSistema)
async def get_system_config(db: Session = Depends(get_db),
                          current_user: models.Usuario = Depends(get_current_active_user)):
    config = db.query(models.ConfiguracionSistema).first()
    if not config:
        # Crear configuración predeterminada si no existe
        config = models.ConfiguracionSistema(nombre_empresa="Tecnoservicios J.A.")
        db.add(config)
        db.commit()
        db.refresh(config)
    return config

@router.put("/configuracion", response_model=schemas.ConfiguracionSistema)
async def update_system_config(config_data: schemas.ConfiguracionSistemaUpdate, db: Session = Depends(get_db),
                              current_user: models.Usuario = Depends(is_admin)):
    config = db.query(models.ConfiguracionSistema).first()
    if not config:
        # Crear configuración si no existe
        config = models.ConfiguracionSistema(**config_data.dict())
        db.add(config)
    else:
        # Actualizar configuración existente
        for key, value in config_data.dict().items():
            setattr(config, key, value)
    
    db.commit()
    db.refresh(config)
    return config
