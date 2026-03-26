# Auth App - Full Stack

Aplicación de autenticación completa con backend en FastAPI (Python) y frontend en React + Vite (JavaScript).

## Arquitectura

- **Backend**: FastAPI con SQLAlchemy, JWT tokens, CORS configurado.
- **Frontend**: React con Vite, componentes de Login/Register, llamadas a API con Axios.
- **Base de datos**: SQLite para desarrollo (configurable a PostgreSQL en producción).
- **Tests**: Pytest para backend, Vitest para frontend.

## Requisitos previos

- Node.js (versión 18+)
- Python (versión 3.8+)
- pip para instalar dependencias Python

## Instalación y configuración

### 1. Clonar o navegar al proyecto

```bash
cd /path/to/practice
```

### 2. Configurar Backend

```bash
cd backend
pip install -r requirements.txt
```

El archivo `.env` ya está configurado para desarrollo con SQLite.

### 3. Configurar Frontend

```bash
cd ../frontend
npm install
```

### 4. Instalar dependencias de testing (opcional, para tests)

En frontend:
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom
```

## Ejecutar la aplicación completa

### Opción 1: Ejecutar backend y frontend por separado

#### Terminal 1: Backend
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```

### Opción 2: Usar scripts (si configuras)

Puedes crear un script en la raíz para ejecutar ambos.

## Acceder a la aplicación

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Docs API**: http://localhost:8000/docs (Swagger UI)

## Flujo de la aplicación

1. Abre http://localhost:5173
2. Verás el formulario de Login
3. Si no tienes cuenta, haz clic en "Regístrate aquí"
4. Regístrate con username/password
5. Después de registro exitoso, serás redirigido a Login
6. Inicia sesión
7. Verás la pantalla de bienvenida con tu token

## Tests

### Backend
```bash
cd backend
pytest tests/
```

### Frontend
```bash
cd frontend
npm run test
```

## Variables de entorno

### Backend (.env)
- `DATABASE_URL`: URL de la base de datos (default: sqlite:///./auth.db)
- `SECRET_KEY`: Clave secreta para JWT (cambiar en producción)
- `CORS_ORIGINS`: Orígenes permitidos para CORS (default: http://localhost:5173)

### Frontend
- `VITE_API_URL`: URL del backend (default: http://localhost:8000)

## Desarrollo

- Backend usa SQLAlchemy con modelos en `app/models.py`
- Frontend usa componentes en `src/components/`
- Estilos separados en archivos CSS
- Principios SOLID aplicados

## Producción

- Cambiar `DATABASE_URL` a PostgreSQL
- Configurar `SECRET_KEY` segura
- Construir frontend: `npm run build`
- Servir frontend estático y backend con uvicorn/gunicorn

## Ejecutar la aplicación completa

### Opción 1: Ejecutar backend y frontend por separado

#### Terminal 1: Backend
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```

### Opción 2: Usar scripts (si configuras)

Puedes crear un script en la raíz para ejecutar ambos.

## Acceder a la aplicación

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Docs API**: http://localhost:8000/docs (Swagger UI)

## Flujo de la aplicación

1. Abre http://localhost:5173
2. Verás el formulario de Login
3. Si no tienes cuenta, haz clic en "Regístrate aquí"
4. Regístrate con username/password
5. Después de registro exitoso, serás redirigido a Login
6. Inicia sesión
7. Verás la pantalla de bienvenida con tu token

## Tests

### Backend
```bash
cd backend
pytest tests/
```

### Frontend
```bash
cd frontend
npm run test
```

## Variables de entorno

### Backend (.env)
- `DATABASE_URL`: URL de la base de datos (default: sqlite:///./auth.db)
- `SECRET_KEY`: Clave secreta para JWT (cambiar en producción)
- `CORS_ORIGINS`: Orígenes permitidos para CORS (default: http://localhost:5173)

### Frontend
- `VITE_API_URL`: URL del backend (default: http://localhost:8000)

## Desarrollo

- Backend usa SQLAlchemy con modelos en `app/models.py`
- Frontend usa componentes en `src/components/`
- Estilos separados en archivos CSS
- Principios SOLID aplicados

## Producción

- Cambiar `DATABASE_URL` a PostgreSQL
- Configurar `SECRET_KEY` segura
- Construir frontend: `npm run build`
- Servir frontend estático y backend con uvicorn/gunicorn