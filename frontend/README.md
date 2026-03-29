# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Cómo correr el frontend

1. Instala dependencias dentro de `frontend`:
   - `npm install`
2. Ejecuta el servidor de desarrollo (Vite):
   - `npm run dev`
3. Abre `http://localhost:5173` (o la dirección que indique Vite).

## Cómo correr el backend

1. Navega al directorio `backend`:
   - `cd backend`
2. Instala dependencias (si usas Poetry):
   - `poetry install`
   - O si usas pip: `pip install -r requirements.txt`
3. Ejecuta el servidor:
   - `poetry run uvicorn app.main:app --reload`
   - O si usas pip: `uvicorn app.main:app --reload`
4. El backend estará en `http://localhost:8000`

## Cómo correr los tests

### Tests unitarios y de integración (Frontend)
- `npm run test` (ejecuta Vitest)
- `npm run test:ui` (si tienes UI configurada)

### Tests unitarios (Backend)
- Desde `backend`: `pytest tests/test_auth.py`
- Para integración: `pytest tests/test_integration.py`

## Qué hace esta UI

### Autenticación
- Componente de `Login` en `src/components/Login.jsx`
- Componente de `Register` en `src/components/Register.jsx`
- Servicio de llamadas a la API en `src/services/auth.js`

### Chat
- Componente `ChatPage` en `src/components/ChatPage.jsx` - Página principal de chats
- Componente `ChatList` en `src/components/ChatList.jsx` - Lista de conversaciones
- Componente `ChatWindow` en `src/components/ChatWindow.jsx` - Ventana de conversación
- Componente `NewMessageModal` en `src/components/NewMessageModal.jsx` - Modal para nuevo mensaje
- Servicio de mensajes en `src/services/messages.js`

## Uso del Chat

1. **Regístrate/Inicia sesión** en la página principal
2. **Después de login**, serás redirigido automáticamente a `/chats`
3. **Verás la lista de conversaciones** en el panel izquierdo
4. **Para enviar un mensaje**:
   - Haz clic en "+ Nuevo mensaje"
   - Ingresa el nombre de usuario del destinatario
   - Escribe tu mensaje
   - Haz clic en "Enviar"
5. **Para ver una conversación**:
   - Haz clic en una conversación de la lista
   - Se abrirá la ventana de chat
   - Puedes enviar mensajes usando el campo de texto

## API Routes del Backend

### Autenticación
- `POST /register` - Registrar usuario
- `POST /login` - Iniciar sesión
- `POST /refresh` - Refrescar token
- `GET /me` - Obtener usuario actual

### Mensajes (requiere autenticación)
- `POST /messages` - Enviar mensaje
- `GET /messages/conversations` - Obtener lista de conversaciones
- `GET /messages/{username}` - Obtener mensajes con un usuario específico

## Prueba de clases y flujo en Python (ruta raíz)

En la raíz del proyecto (`test_flow.py`) hay un flujo de pruebas con `pytest`:

- `AuthService` implementa registro y login.
- `User` representa un usuario.

Ejecutar:

- `pytest test_flow.py`

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
