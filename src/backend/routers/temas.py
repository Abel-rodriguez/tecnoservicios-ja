
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user

router = APIRouter(tags=["Temas"], prefix="/api")

@router.get("/temas", response_model=List[schemas.Tema])
async def get_temas(db: Session = Depends(get_db),
                 current_user: models.Usuario = Depends(get_current_active_user)):
    return db.query(models.Temas).all()

@router.get("/paletas", response_model=List[schemas.Paleta])
async def get_paletas(db: Session = Depends(get_db),
                    current_user: models.Usuario = Depends(get_current_active_user)):
    return db.query(models.Paletas).all()

@router.get("/idiomas", response_model=List[schemas.Idioma])
async def get_idiomas(db: Session = Depends(get_db),
                    current_user: models.Usuario = Depends(get_current_active_user)):
    return db.query(models.Idiomas).all()

@router.get("/preferencias", response_model=schemas.PreferenciasUsuario)
async def get_preferencias(db: Session = Depends(get_db),
                         current_user: models.Usuario = Depends(get_current_active_user)):
    preferencias = db.query(models.PreferenciasUsuario).filter(
        models.PreferenciasUsuario.usuario_id == current_user.usuario_id
    ).first()
    
    if not preferencias:
        # Crear preferencias por defecto si no existen
        tema_default = db.query(models.Temas).first()
        paleta_default = db.query(models.Paletas).first()
        idioma_default = db.query(models.Idiomas).filter(models.Idiomas.idioma_codigo == "es").first()
        
        if not tema_default or not paleta_default or not idioma_default:
            raise HTTPException(status_code=404, detail="No se encontraron configuraciones por defecto")
        
        preferencias = models.PreferenciasUsuario(
            usuario_id=current_user.usuario_id,
            tema_id=tema_default.tema_id,
            paleta_id=paleta_default.paleta_id,
            idioma_id=idioma_default.idioma_id
        )
        db.add(preferencias)
        db.commit()
        db.refresh(preferencias)
    
    return preferencias

@router.put("/preferencias", response_model=schemas.PreferenciasUsuario)
async def update_preferencias(
    pref_data: schemas.PreferenciasUsuarioBase,
    db: Session = Depends(get_db),
    current_user: models.Usuario = Depends(get_current_active_user)
):
    preferencias = db.query(models.PreferenciasUsuario).filter(
        models.PreferenciasUsuario.usuario_id == current_user.usuario_id
    ).first()
    
    if not preferencias:
        # Crear preferencias nuevas
        preferencias = models.PreferenciasUsuario(**pref_data.dict())
        db.add(preferencias)
    else:
        # Actualizar preferencias existentes
        for key, value in pref_data.dict().items():
            setattr(preferencias, key, value)
    
    db.commit()
    db.refresh(preferencias)
    return preferencias
