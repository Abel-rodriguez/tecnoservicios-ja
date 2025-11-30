
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
import uvicorn
import os
from dotenv import load_dotenv
import logging

from database import engine, Base
import models
from routers import (
    auth_router,
    usuarios_router,
    configuracion_router,
    tecnicos_router,
    clientes_router,
    electrodomesticos_router,
    reparaciones_router,
    temas_router
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)

try:
    Base.metadata.create_all(bind=engine)
    logger.info("Tablas de base de datos creadas/verificadas correctamente")
except Exception as e:
    logger.error(f"Error al crear tablas en la base de datos: {e}")
    raise

load_dotenv()

app = FastAPI(
    title="TecnoServiciosJA API",
    description="API para el sistema de gestión de servicios técnicos",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(usuarios_router)
app.include_router(configuracion_router)
app.include_router(tecnicos_router)
app.include_router(clientes_router)
app.include_router(electrodomesticos_router)
app.include_router(reparaciones_router)
app.include_router(temas_router)

@app.get("/", tags=["Health Check"])
async def root():
    return {
        "status": "online",
        "message": "TecnoServiciosJA API is running",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
