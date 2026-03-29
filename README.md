# QuickMail - Mini Gmail Clone

Aplicación de mensajería completa con backend en FastAPI (Python) y frontend en React + Vite (JavaScript). Permite a los usuarios registrarse, iniciar sesión y enviar mensajes a otros usuarios.

## Arquitectura

- **Backend**: FastAPI con SQLAlchemy, JWT tokens, CORS configurado, arquitectura basada en routers.
- **Frontend**: React con Vite, React Router, componentes de Login/Register/Chat, llamadas a API con Axios.
- **Base de datos**: SQLite para desarrollo (configurable a PostgreSQL en producción).
- **Tests**: Pytest para backend, Vitest para frontend.

## Características Principales

✅ **Autenticación completa**: Registro, login, tokens JWT
✅ **Chat en tiempo real**: Envío y recepción de mensajes
✅ **Lista de conversaciones**: Vista de todos los chats activos
✅ **Interfaz intuitiva**: UI similar a Gmail/WhatsApp
✅ **Arquitectura escalable**: Routers separados para auth y mensajes
✅ **Código limpio**: Principios SOLID aplicados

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

### Terminal 1: Backend
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```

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
7. Serás redirigido automáticamente a la página de chats (`/chats`)
8. Haz clic en "+ Nuevo mensaje" para enviar un mensaje a otro usuario
9. Ingresa el username del destinatario y tu mensaje
10. El chat se abrirá automáticamente y podrás continuar la conversación
11. Todas tus conversaciones aparecerán en la lista lateral

## Estructura del Proyecto

### Backend
```
backend/app/
├── routers/
│   ├── auth.py          # Rutas de autenticación
│   └── messages.py      # Rutas de mensajes
├── main.py              # Aplicación principal
├── models.py            # Modelos de base de datos
├── schemas.py           # Esquemas Pydantic
├── crud.py              # Operaciones de base de datos
├── auth.py              # Utilidades de autenticación
└── database.py          # Configuración de base de datos
```

### Frontend
```
frontend/src/
├── components/
│   ├── Login.jsx              # Formulario de login
│   ├── Register.jsx           # Formulario de registro
│   ├── ChatPage.jsx           # Página principal de chats
│   ├── ChatList.jsx           # Lista de conversaciones
│   ├── ChatWindow.jsx         # Ventana de chat
│   └── NewMessageModal.jsx    # Modal para nuevo mensaje
├── services/
│   ├── auth.js                # Llamadas API de autenticación
│   └── messages.js            # Llamadas API de mensajes
└── App.jsx                    # Enrutamiento principal
```

## API Endpoints

### Autenticación
- `POST /register` - Registrar nuevo usuario
- `POST /login` - Iniciar sesión
- `POST /refresh` - Refrescar token
- `GET /me` - Obtener información del usuario actual

### Mensajes
- `POST /messages` - Enviar mensaje a otro usuario
- `GET /messages/conversations` - Obtener todas las conversaciones
- `GET /messages/{username}` - Obtener mensajes con un usuario específico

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
- Arquitectura basada en routers para escalabilidad

## Producción

- Cambiar `DATABASE_URL` a PostgreSQL
- Configurar `SECRET_KEY` segura
- Construir frontend: `npm run build`
- Servir frontend estático y backend con uvicorn/gunicorn

## Documentación Adicional

Para más detalles sobre la implementación, consulta [`IMPLEMENTATION.md`](IMPLEMENTATION.md)

## Características Técnicas

### Backend
- **FastAPI**: Framework moderno y rápido
- **SQLAlchemy**: ORM para manejo de base de datos
- **JWT**: Autenticación basada en tokens
- **Bcrypt**: Hash seguro de contraseñas
- **Router-based architecture**: Código modular y escalable

### Frontend
- **React 19**: Última versión de React
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para llamadas API
- **Vite**: Build tool rápido
- **CSS Modules**: Estilos encapsulados

## Seguridad

- Contraseñas hasheadas con bcrypt y salt
- Tokens JWT para autenticación stateless
- CORS configurado para orígenes específicos
- Prevención de SQL injection con SQLAlchemy ORM
- Prevención de XSS con escape automático de React

## Próximas Mejoras

- [ ] WebSockets para mensajería en tiempo real
- [ ] Indicadores de lectura de mensajes
- [ ] Indicadores de "escribiendo..."
- [ ] Adjuntar archivos e imágenes
- [ ] Chats grupales
- [ ] Búsqueda de mensajes y usuarios
- [ ] Notificaciones del navegador
