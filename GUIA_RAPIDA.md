# Guía Rápida - QuickMail

## 🚀 Inicio Rápido

### 1. Instalar Dependencias

**Backend:**
```bash
cd backend
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Ejecutar la Aplicación

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn app.main:app --reload
```
✅ Backend corriendo en: http://localhost:8000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend corriendo en: http://localhost:5173

### 3. Usar la Aplicación

1. **Registrar dos usuarios** (para poder chatear):
   - Abre http://localhost:5173
   - Haz clic en "Regístrate aquí"
   - Crea usuario 1: `usuario1` / `password123`
   - Cierra sesión
   - Crea usuario 2: `usuario2` / `password123`

2. **Enviar mensajes**:
   - Inicia sesión con `usuario1`
   - Haz clic en "+ Nuevo mensaje"
   - Ingresa `usuario2` como destinatario
   - Escribe tu mensaje y envía
   - ¡El chat se abrirá automáticamente!

3. **Ver conversaciones**:
   - Todas tus conversaciones aparecen en la lista lateral
   - Haz clic en cualquier conversación para abrirla
   - Los mensajes se muestran en orden cronológico

## 📋 Características Implementadas

### ✅ 1. UI de Chats
- **ChatList**: Lista de conversaciones con avatares y últimos mensajes
- **ChatWindow**: Ventana de chat con burbujas de mensajes
- **NewMessageModal**: Modal para iniciar nuevas conversaciones
- **Diseño responsive**: Funciona en desktop y móvil

### ✅ 2. Redirect después de Login
- Login exitoso → Redirect automático a `/chats`
- Token guardado en localStorage
- Rutas protegidas (no puedes acceder a `/chats` sin login)
- Logout → Redirect a página de login

### ✅ 3. Lógica de Mensajes con APIs

**Backend - Arquitectura con Routers:**
```
backend/app/routers/
├── auth.py       → Endpoints de autenticación
└── messages.py   → Endpoints de mensajes
```

**Endpoints de Mensajes:**
- `POST /messages` - Enviar mensaje
- `GET /messages/conversations` - Listar conversaciones
- `GET /messages/{username}` - Ver mensajes con un usuario

**Frontend - Servicios:**
```javascript
// services/messages.js
sendMessage(username, content, token)
getConversations(token)
getMessages(username, token)
```

## 🏗️ Arquitectura

### Backend (FastAPI)
```
main.py
  ├── include_router(auth.router)
  └── include_router(messages.router)

routers/auth.py
  ├── POST /register
  ├── POST /login
  ├── POST /refresh
  └── GET /me

routers/messages.py
  ├── POST /messages
  ├── GET /messages/conversations
  └── GET /messages/{username}
```

### Frontend (React)
```
App.jsx (Router)
  ├── / → AuthPage (Login/Register)
  └── /chats → ChatPage
                ├── ChatList
                ├── ChatWindow
                └── NewMessageModal
```

## 🔐 Flujo de Autenticación

1. Usuario se registra → Hash de password con bcrypt
2. Usuario hace login → Genera JWT token
3. Token se guarda en localStorage
4. Todas las peticiones a `/messages/*` incluyen el token
5. Backend valida el token en cada petición

## 💾 Base de Datos

**Tablas:**
- `users`: id, username, password_hash, salt, created_at
- `messages`: id, sender_id, receiver_id, content, created_at

**Relaciones:**
- User tiene muchos sent_messages
- User tiene muchos received_messages
- Message pertenece a sender (User)
- Message pertenece a receiver (User)

## 🧪 Probar la Aplicación

### Escenario de Prueba Completo:

1. **Crear usuarios:**
   ```
   Usuario A: alice / password123
   Usuario B: bob / password123
   ```

2. **Alice envía mensaje a Bob:**
   - Login como alice
   - Nuevo mensaje → bob
   - Escribe: "Hola Bob!"
   - Enviar

3. **Bob responde:**
   - Logout de alice
   - Login como bob
   - Ver conversación con alice
   - Responder: "Hola Alice!"

4. **Verificar:**
   - Ambos usuarios ven la conversación en su lista
   - Los mensajes aparecen en orden cronológico
   - Los mensajes enviados aparecen a la derecha
   - Los mensajes recibidos aparecen a la izquierda

## 📊 API Documentation

Una vez el backend esté corriendo, visita:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🐛 Troubleshooting

### Backend no inicia:
```bash
# Verificar que las dependencias estén instaladas
pip list | grep fastapi

# Reinstalar si es necesario
pip install -r requirements.txt
```

### Frontend no inicia:
```bash
# Verificar node_modules
ls node_modules

# Reinstalar si es necesario
rm -rf node_modules
npm install
```

### Error de CORS:
- Verificar que el backend esté corriendo en puerto 8000
- Verificar `.env` en backend: `CORS_ORIGINS=http://localhost:5173`

### Token inválido:
- Hacer logout y login nuevamente
- Verificar que el token no haya expirado
- Limpiar localStorage: `localStorage.clear()`

## 📝 Código Limpio - SOLID

### Single Responsibility:
- Cada componente tiene una responsabilidad única
- Routers separados por funcionalidad
- Servicios separados para API calls

### Open/Closed:
- Fácil agregar nuevos routers sin modificar main.py
- Fácil agregar nuevos componentes sin modificar App.jsx

### Dependency Inversion:
- Componentes dependen de servicios (abstracciones)
- Routers usan dependency injection

## 🚀 Próximos Pasos

1. **WebSockets**: Mensajes en tiempo real
2. **Typing indicators**: "Usuario está escribiendo..."
3. **Read receipts**: Marcar mensajes como leídos
4. **File uploads**: Enviar imágenes y archivos
5. **Group chats**: Conversaciones grupales
6. **Search**: Buscar mensajes y usuarios
7. **Notifications**: Notificaciones del navegador

## 📚 Recursos

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [React Docs](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [SQLAlchemy](https://www.sqlalchemy.org/)
- [Vite](https://vitejs.dev/)