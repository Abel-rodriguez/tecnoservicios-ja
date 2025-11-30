
# FastAPI Backend para TecnoServiciosJA

Este backend proporciona una API RESTful para gestionar clientes, electrodomésticos, reparaciones y tickets del sistema TecnoServiciosJA.

## Instalación

1. Crear un entorno virtual de Python:
```
python -m venv venv
```

2. Activar el entorno virtual:
```
# En Windows
venv\Scripts\activate

# En macOS/Linux
source venv/bin/activate
```

3. Instalar dependencias:
```
pip install -r requirements.txt
```

4. Configurar variables de entorno:
```
cp .env.example .env
```
Edita el archivo `.env` con las credenciales correctas de la base de datos.

## Ejecución

Para iniciar el servidor de desarrollo:
```
uvicorn main:app --reload
```

La API estará disponible en http://localhost:8000.
La documentación automática está disponible en http://localhost:8000/docs.

## Estructura del Proyecto

- `main.py`: Punto de entrada de la aplicación y definición de endpoints.
- `database.py`: Configuración de la conexión a la base de datos.
- `models.py`: Definición de modelos SQLAlchemy.
- `schemas.py`: Esquemas Pydantic para validación y serialización.

## Docker

Para construir y ejecutar con Docker:
```
docker build -t tecnoservicios-api .
docker run -p 8000:8000 --env-file .env tecnoservicios-api
```
