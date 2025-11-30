
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user

router = APIRouter(tags=["Clientes"], prefix="/api/clientes")

@router.get("", response_model=List[schemas.Cliente])
def get_clientes(db: Session = Depends(get_db),
                current_user: models.Usuario = Depends(get_current_active_user)):
    clientes = db.query(models.Cliente).all()
    return clientes

@router.get("/{cliente_id}", response_model=schemas.Cliente)
def get_cliente(cliente_id: int, db: Session = Depends(get_db),
               current_user: models.Usuario = Depends(get_current_active_user)):
    cliente = db.query(models.Cliente).filter(models.Cliente.cliente_id == cliente_id).first()
    if cliente is None:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return cliente

@router.post("", response_model=schemas.Cliente)
def create_cliente(cliente: schemas.ClienteCreate, db: Session = Depends(get_db),
                  current_user: models.Usuario = Depends(get_current_active_user)):
    db_cliente = models.Cliente(**cliente.dict())
    db.add(db_cliente)
    db.commit()
    db.refresh(db_cliente)
    return db_cliente

@router.put("/{cliente_id}", response_model=schemas.Cliente)
def update_cliente(cliente_id: int, cliente: schemas.ClienteUpdate, db: Session = Depends(get_db),
                  current_user: models.Usuario = Depends(get_current_active_user)):
    db_cliente = db.query(models.Cliente).filter(models.Cliente.cliente_id == cliente_id).first()
    if db_cliente is None:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    
    update_data = cliente.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_cliente, key, value)
    
    db.commit()
    db.refresh(db_cliente)
    return db_cliente
