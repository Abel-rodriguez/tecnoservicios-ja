
from fastapi import APIRouter, HTTPException, Depends, status
from sqlalchemy.orm import Session
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user, is_admin, get_password_hash, verify_password

router = APIRouter(tags=["Usuarios"], prefix="/api/usuarios")

@router.get("/me", response_model=schemas.Usuario)
async def read_users_me(current_user: models.Usuario = Depends(get_current_active_user)):
    return current_user

@router.post("", response_model=schemas.Usuario)
async def create_user(user: schemas.UsuarioCreate, db: Session = Depends(get_db), 
                     current_user: models.Usuario = Depends(is_admin)):
    db_user = db.query(models.Usuario).filter(models.Usuario.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="El nombre de usuario ya está en uso")
    
    db_email = db.query(models.Usuario).filter(models.Usuario.email == user.email).first()
    if db_email:
        raise HTTPException(status_code=400, detail="El email ya está en uso")
    
    hashed_password = get_password_hash(user.password)
    db_user = models.Usuario(
        username=user.username,
        password_hash=hashed_password,
        email=user.email,
        nombre=user.nombre,
        apellido=user.apellido,
        rol=user.rol
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.get("", response_model=List[schemas.Usuario])
async def read_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db),
                    current_user: models.Usuario = Depends(is_admin)):
    users = db.query(models.Usuario).offset(skip).limit(limit).all()
    return users

@router.get("/{user_id}", response_model=schemas.Usuario)
async def read_user(user_id: int, db: Session = Depends(get_db),
                   current_user: models.Usuario = Depends(is_admin)):
    db_user = db.query(models.Usuario).filter(models.Usuario.usuario_id == user_id).first()
    if db_user is None:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return db_user

@router.put("/{user_id}", response_model=schemas.Usuario)
async def update_user(user_id: int, user: schemas.UsuarioUpdate, db: Session = Depends(get_db),
                     current_user: models.Usuario = Depends(is_admin)):
    db_user = db.query(models.Usuario).filter(models.Usuario.usuario_id == user_id).first()
    if db_user is None:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    user_data = user.dict(exclude_unset=True)
    for key, value in user_data.items():
        setattr(db_user, key, value)
    
    db.commit()
    db.refresh(db_user)
    return db_user

@router.delete("/{user_id}", status_code=204)
async def delete_user(user_id: int, db: Session = Depends(get_db),
                     current_user: models.Usuario = Depends(is_admin)):
    db_user = db.query(models.Usuario).filter(models.Usuario.usuario_id == user_id).first()
    if db_user is None:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    db.delete(db_user)
    db.commit()
    return {"ok": True}

@router.post("/cambiar-password", status_code=200)
async def change_password(password_data: schemas.UsuarioChangePassword, db: Session = Depends(get_db),
                         current_user: models.Usuario = Depends(get_current_active_user)):
    if not verify_password(password_data.password_actual, current_user.password_hash):
        raise HTTPException(status_code=400, detail="Contraseña actual incorrecta")
    
    current_user.password_hash = get_password_hash(password_data.password_nueva)
    db.commit()
    return {"mensaje": "Contraseña actualizada correctamente"}
