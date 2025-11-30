
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List, Optional

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user

router = APIRouter(tags=["Reparaciones"], prefix="/api")

@router.get("/reparaciones", response_model=List[schemas.ReparacionCompleta])
def get_reparaciones(cliente_id: Optional[int] = None, db: Session = Depends(get_db),
                    current_user: models.Usuario = Depends(get_current_active_user)):
    query = db.query(models.Reparacion)
    if cliente_id:
        query = query.filter(models.Reparacion.cliente_id == cliente_id)
    reparaciones = query.all()
    
    result = []
    for reparacion in reparaciones:
        electrodomestico = db.query(models.Electrodomestico).filter(
            models.Electrodomestico.elec_id == reparacion.elec_id
        ).first()
        
        estado_actual = db.query(models.ReparacionEstado, models.EstadoRep).join(
            models.EstadoRep, models.ReparacionEstado.est_rep_id == models.EstadoRep.est_rep_id
        ).filter(
            models.ReparacionEstado.rep_id == reparacion.rep_id
        ).order_by(
            models.ReparacionEstado.fecha_cambio.desc()
        ).first()
        
        rep_completa = schemas.ReparacionCompleta(
            **{k: v for k, v in reparacion.__dict__.items() if k != '_sa_instance_state'},
            electrodomestico=electrodomestico,
            estado_actual=estado_actual[1] if estado_actual else None
        )
        result.append(rep_completa)
    
    return result

@router.post("/reparaciones", response_model=schemas.Reparacion)
def create_reparacion(reparacion_data: schemas.ReparacionCreate, db: Session = Depends(get_db),
                     current_user: models.Usuario = Depends(get_current_active_user)):
    nueva_reparacion = models.Reparacion(
        cliente_id=reparacion_data.cliente_id,
        elec_id=reparacion_data.elec_id,
        rep_falla_ec=reparacion_data.rep_falla_ec
    )
    db.add(nueva_reparacion)
    db.commit()
    db.refresh(nueva_reparacion)
    
    nuevo_estado = models.ReparacionEstado(
        rep_id=nueva_reparacion.rep_id,
        est_rep_id=1  # Estado "Pendiente"
    )
    db.add(nuevo_estado)
    
    db.commit()
    return nueva_reparacion

@router.get("/estados", response_model=List[schemas.EstadoRep])
def get_estados(db: Session = Depends(get_db),
               current_user: models.Usuario = Depends(get_current_active_user)):
    return db.query(models.EstadoRep).all()

@router.post("/reparaciones/{rep_id}/estado", response_model=schemas.ReparacionEstado)
def update_estado_reparacion(
    rep_id: int, 
    estado_data: schemas.ReparacionEstadoCreate, 
    db: Session = Depends(get_db),
    current_user: models.Usuario = Depends(get_current_active_user)
):
    reparacion = db.query(models.Reparacion).filter(models.Reparacion.rep_id == rep_id).first()
    if not reparacion:
        raise HTTPException(status_code=404, detail="Reparación no encontrada")
    
    nuevo_estado = models.ReparacionEstado(
        rep_id=rep_id,
        est_rep_id=estado_data.est_rep_id
    )
    db.add(nuevo_estado)
    db.commit()
    db.refresh(nuevo_estado)
    
    if estado_data.est_rep_id in [5, 6]:
        reparacion.rep_fecha_fin = nuevo_estado.fecha_cambio
        db.commit()
    
    return nuevo_estado
