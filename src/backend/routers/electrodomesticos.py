
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user

router = APIRouter(tags=["Electrodomésticos"], prefix="/api/electrodomesticos")

@router.get("", response_model=List[schemas.Electrodomestico])
def get_electrodomesticos(cliente_id: Optional[int] = None, db: Session = Depends(get_db),
                         current_user: models.Usuario = Depends(get_current_active_user)):
    query = db.query(models.Electrodomestico)
    if cliente_id:
        query = query.filter(models.Electrodomestico.cliente_id == cliente_id)
    return query.all()

@router.post("", response_model=schemas.Electrodomestico)
def create_electrodomestico(electrodomestico: schemas.ElectrodomesticoCreate, db: Session = Depends(get_db),
                           current_user: models.Usuario = Depends(get_current_active_user)):
    db_electrodomestico = models.Electrodomestico(**electrodomestico.dict())
    db.add(db_electrodomestico)
    db.commit()
    db.refresh(db_electrodomestico)
    return db_electrodomestico

@router.put("/{elec_id}", response_model=schemas.Electrodomestico)
def update_electrodomestico(elec_id: int, electrodomestico: schemas.ElectrodomesticoUpdate, db: Session = Depends(get_db),
                           current_user: models.Usuario = Depends(get_current_active_user)):
    db_electrodomestico = db.query(models.Electrodomestico).filter(models.Electrodomestico.elec_id == elec_id).first()
    if db_electrodomestico is None:
        raise HTTPException(status_code=404, detail="Electrodoméstico no encontrado")
    
    update_data = electrodomestico.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_electrodomestico, key, value)
    
    db.commit()
    db.refresh(db_electrodomestico)
    return db_electrodomestico
