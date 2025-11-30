
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session, joinedload
from typing import List

from .. import models, schemas
from ..database import get_db
from ..auth import get_current_active_user

router = APIRouter(tags=["Tickets"], prefix="/api/tickets")

@router.get("", response_model=List[schemas.Ticket])
def get_tickets(db: Session = Depends(get_db),
               current_user: models.Usuario = Depends(get_current_active_user)):
    tickets = db.query(models.Ticket).options(
        joinedload(models.Ticket.cliente),
        joinedload(models.Ticket.reparacion),
        joinedload(models.Ticket.ticket_electrodomesticos).joinedload(models.TicketElectrodomestico.electrodomestico)
    ).all()
    
    result = []
    for ticket in tickets:
        ticket_dict = {
            "tic_id": ticket.tic_id,
            "cliente_id": ticket.cliente_id,
            "rep_id": ticket.rep_id,
            "tic_note": ticket.tic_note,
            "tic_fecha": ticket.tic_fecha,
            "cliente": ticket.cliente,
            "reparacion": ticket.reparacion,
            "electrodomesticos": [te.electrodomestico for te in ticket.ticket_electrodomesticos]
        }
        result.append(ticket_dict)
    
    return result

@router.get("/{ticket_id}", response_model=schemas.Ticket)
def get_ticket(ticket_id: int, db: Session = Depends(get_db),
              current_user: models.Usuario = Depends(get_current_active_user)):
    ticket = db.query(models.Ticket).options(
        joinedload(models.Ticket.cliente),
        joinedload(models.Ticket.reparacion),
        joinedload(models.Ticket.ticket_electrodomesticos).joinedload(models.TicketElectrodomestico.electrodomestico)
    ).filter(models.Ticket.tic_id == ticket_id).first()
    
    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket no encontrado")
    
    return {
        "tic_id": ticket.tic_id,
        "cliente_id": ticket.cliente_id,
        "rep_id": ticket.rep_id,
        "tic_note": ticket.tic_note,
        "tic_fecha": ticket.tic_fecha,
        "cliente": ticket.cliente,
        "reparacion": ticket.reparacion,
        "electrodomesticos": [te.electrodomestico for te in ticket.ticket_electrodomesticos]
    }

@router.post("", response_model=schemas.Ticket)
def create_ticket(ticket: schemas.TicketCreate, db: Session = Depends(get_db),
                 current_user: models.Usuario = Depends(get_current_active_user)):
    ticket_data = ticket.dict()
    electrodomestico_ids = ticket_data.pop('electrodomestico_ids')
    
    db_ticket = models.Ticket(**ticket_data)
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)
    
    for elec_id in electrodomestico_ids:
        ticket_elec = models.TicketElectrodomestico(
            ticket_id=db_ticket.tic_id,
            elec_id=elec_id
        )
        db.add(ticket_elec)
    
    db.commit()
    
    ticket_with_relations = db.query(models.Ticket).options(
        joinedload(models.Ticket.cliente),
        joinedload(models.Ticket.reparacion),
        joinedload(models.Ticket.ticket_electrodomesticos).joinedload(models.TicketElectrodomestico.electrodomestico)
    ).filter(models.Ticket.tic_id == db_ticket.tic_id).first()
    
    return {
        "tic_id": ticket_with_relations.tic_id,
        "cliente_id": ticket_with_relations.cliente_id,
        "rep_id": ticket_with_relations.rep_id,
        "tic_note": ticket_with_relations.tic_note,
        "tic_fecha": ticket_with_relations.tic_fecha,
        "cliente": ticket_with_relations.cliente,
        "reparacion": ticket_with_relations.reparacion,
        "electrodomesticos": [te.electrodomestico for te in ticket_with_relations.ticket_electrodomesticos]
    }

@router.put("/{ticket_id}", response_model=schemas.Ticket)
def update_ticket(ticket_id: int, ticket: schemas.TicketUpdate, db: Session = Depends(get_db),
                 current_user: models.Usuario = Depends(get_current_active_user)):
    db_ticket = db.query(models.Ticket).filter(models.Ticket.tic_id == ticket_id).first()
    if db_ticket is None:
        raise HTTPException(status_code=404, detail="Ticket no encontrado")
    
    ticket_data = ticket.dict(exclude_unset=True)
    electrodomestico_ids = ticket_data.pop('electrodomestico_ids', None)
    
    for key, value in ticket_data.items():
        setattr(db_ticket, key, value)
    
    if electrodomestico_ids is not None:
        db.query(models.TicketElectrodomestico).filter(
            models.TicketElectrodomestico.ticket_id == ticket_id
        ).delete()
        
        for elec_id in electrodomestico_ids:
            ticket_elec = models.TicketElectrodomestico(
                ticket_id=ticket_id,
                elec_id=elec_id
            )
            db.add(ticket_elec)
    
    db.commit()
    db.refresh(db_ticket)
    
    ticket_with_relations = db.query(models.Ticket).options(
        joinedload(models.Ticket.cliente),
        joinedload(models.Ticket.reparacion),
        joinedload(models.Ticket.ticket_electrodomesticos).joinedload(models.TicketElectrodomestico.electrodomestico)
    ).filter(models.Ticket.tic_id == ticket_id).first()
    
    return {
        "tic_id": ticket_with_relations.tic_id,
        "cliente_id": ticket_with_relations.cliente_id,
        "rep_id": ticket_with_relations.rep_id,
        "tic_note": ticket_with_relations.tic_note,
        "tic_fecha": ticket_with_relations.tic_fecha,
        "cliente": ticket_with_relations.cliente,
        "reparacion": ticket_with_relations.reparacion,
        "electrodomesticos": [te.electrodomestico for te in ticket_with_relations.ticket_electrodomesticos]
    }

@router.delete("/{ticket_id}", status_code=204)
def delete_ticket(ticket_id: int, db: Session = Depends(get_db),
                 current_user: models.Usuario = Depends(get_current_active_user)):
    db_ticket = db.query(models.Ticket).filter(models.Ticket.tic_id == ticket_id).first()
    if db_ticket is None:
        raise HTTPException(status_code=404, detail="Ticket no encontrado")
    
    db.delete(db_ticket)
    db.commit()
    return {"ok": True}

@router.post("/{ticket_id}/electrodomesticos/{elec_id}")
def add_electrodomestico_to_ticket(ticket_id: int, elec_id: int, db: Session = Depends(get_db),
                                  current_user: models.Usuario = Depends(get_current_active_user)):
    ticket = db.query(models.Ticket).filter(models.Ticket.tic_id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket no encontrado")
    
    electrodomestico = db.query(models.Electrodomestico).filter(models.Electrodomestico.elec_id == elec_id).first()
    if not electrodomestico:
        raise HTTPException(status_code=404, detail="Electrodoméstico no encontrado")
    
    existing = db.query(models.TicketElectrodomestico).filter(
        models.TicketElectrodomestico.ticket_id == ticket_id,
        models.TicketElectrodomestico.elec_id == elec_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="El electrodoméstico ya está asociado a este ticket")
    
    ticket_elec = models.TicketElectrodomestico(
        ticket_id=ticket_id,
        elec_id=elec_id
    )
    db.add(ticket_elec)
    db.commit()
    
    return {"message": "Electrodoméstico asociado al ticket exitosamente"}

@router.delete("/{ticket_id}/electrodomesticos/{elec_id}")
def remove_electrodomestico_from_ticket(ticket_id: int, elec_id: int, db: Session = Depends(get_db),
                                       current_user: models.Usuario = Depends(get_current_active_user)):
    ticket_elec = db.query(models.TicketElectrodomestico).filter(
        models.TicketElectrodomestico.ticket_id == ticket_id,
        models.TicketElectrodomestico.elec_id == elec_id
    ).first()
    
    if not ticket_elec:
        raise HTTPException(status_code=404, detail="Asociación no encontrada")
    
    db.delete(ticket_elec)
    db.commit()
    
    return {"message": "Electrodoméstico removido del ticket exitosamente"}

@router.get("/{ticket_id}/complete")
def get_ticket_complete(ticket_id: int, db: Session = Depends(get_db),
                       current_user: models.Usuario = Depends(get_current_active_user)):
    ticket = db.query(models.Ticket).options(
        joinedload(models.Ticket.cliente),
        joinedload(models.Ticket.reparacion),
        joinedload(models.Ticket.ticket_electrodomesticos).joinedload(models.TicketElectrodomestico.electrodomestico)
    ).filter(models.Ticket.tic_id == ticket_id).first()
    
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket no encontrado")
    
    electrodomesticos_cliente = db.query(models.Electrodomestico).filter(
        models.Electrodomestico.cliente_id == ticket.cliente_id
    ).all()
    
    return {
        "ticket": {
            "tic_id": ticket.tic_id,
            "cliente_id": ticket.cliente_id,
            "rep_id": ticket.rep_id,
            "tic_note": ticket.tic_note,
            "tic_fecha": ticket.tic_fecha,
            "electrodomesticos": [te.electrodomestico for te in ticket.ticket_electrodomesticos]
        },
        "cliente": ticket.cliente,
        "reparacion": ticket.reparacion,
        "electrodomesticos": electrodomesticos_cliente
    }
