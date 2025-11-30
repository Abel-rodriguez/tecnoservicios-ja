
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user, is_admin

router = APIRouter(tags=["Técnicos"], prefix="/api/tecnicos")

@router.get("", response_model=List[schemas.Tecnico])
def get_tecnicos(db: Session = Depends(get_db),
               current_user: models.Usuario = Depends(get_current_active_user)):
    tecnicos = db.query(models.Tecnico).all()
    return tecnicos

@router.post("", response_model=schemas.Tecnico)
def create_tecnico(tecnico: schemas.TecnicoCreate, db: Session = Depends(get_db),
                  current_user: models.Usuario = Depends(get_current_active_user)):
    db_tecnico = models.Tecnico(**tecnico.dict())
    db.add(db_tecnico)
    db.commit()
    db.refresh(db_tecnico)
    return db_tecnico

@router.get("/{tecnico_id}", response_model=schemas.Tecnico)
def get_tecnico(tecnico_id: int, db: Session = Depends(get_db),
               current_user: models.Usuario = Depends(get_current_active_user)):
    tecnico = db.query(models.Tecnico).filter(models.Tecnico.tecnico_id == tecnico_id).first()
    if tecnico is None:
        raise HTTPException(status_code=404, detail="Técnico no encontrado")
    return tecnico

@router.put("/{tecnico_id}", response_model=schemas.Tecnico)
def update_tecnico(tecnico_id: int, tecnico: schemas.TecnicoUpdate, db: Session = Depends(get_db),
                  current_user: models.Usuario = Depends(get_current_active_user)):
    db_tecnico = db.query(models.Tecnico).filter(models.Tecnico.tecnico_id == tecnico_id).first()
    if db_tecnico is None:
        raise HTTPException(status_code=404, detail="Técnico no encontrado")
    
    tecnico_data = tecnico.dict(exclude_unset=True)
    for key, value in tecnico_data.items():
        setattr(db_tecnico, key, value)
    
    db.commit()
    db.refresh(db_tecnico)
    return db_tecnico

@router.delete("/{tecnico_id}", status_code=204)
def delete_tecnico(tecnico_id: int, db: Session = Depends(get_db),
                  current_user: models.Usuario = Depends(is_admin)):
    db_tecnico = db.query(models.Tecnico).filter(models.Tecnico.tecnico_id == tecnico_id).first()
    if db_tecnico is None:
        raise HTTPException(status_code=404, detail="Técnico no encontrado")
    db.delete(db_tecnico)
    db.commit()
    return {"ok": True}
