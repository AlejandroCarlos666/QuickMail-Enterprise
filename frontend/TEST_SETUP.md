# Test Setup - QuickMail

## Pasos para Verificar que Todo Funciona

### 1. Limpiar localStorage
Abre la consola del navegador (F12) y ejecuta:
```javascript
localStorage.clear()
location.reload()
```

### 2. Verificar que el Backend está corriendo
- Abre: http://localhost:8000
- Deberías ver: `{"message":"QuickMail API - A mini Gmail clone","version":"1.0.0"}`

### 3. Verificar Swagger UI
- Abre: http://localhost:8000/docs
- Deberías ver la documentación interactiva de la API

### 4. Verificar Frontend
- Abre: http://localhost:5173
- Deberías ver: "Bienvenidos a QuickMail" con el formulario de login

### 5. Crear Usuario de Prueba

**Opción A: Desde el Frontend**
1. Haz clic en "Regístrate aquí"
2. Username: `testuser1`
3. Password: `password123`
4. Haz clic en "Register"

**Opción B: Desde Swagger UI**
1. Ve a http://localhost:8000/docs
2. Expande `POST /register`
3. Haz clic en "Try it out"
4. Ingresa:
```json
{
  "username": "testuser1",
  "password": "password123"
}
```
5. Haz clic en "Execute"

### 6. Hacer Login
1. Vuelve a http://localhost:5173
2. Username: `testuser1`
3. Password: `password123`
4. Haz clic en "Login"
5. Deberías ser redirigido a `/chats`

### 7. Crear Segundo Usuario (para chatear)
1. Haz clic en "Cerrar sesión"
2. Haz clic en "Regístrate aquí"
3. Username: `testuser2`
4. Password: `password123`
5. Registra y luego haz login con `testuser1` nuevamente

### 8. Enviar Mensaje
1. Login como `testuser1`
2. Haz clic en "+ Nuevo mensaje"
3. Para: `testuser2`
4. Mensaje: "Hola! Este es un mensaje de prueba"
5. Haz clic en "Enviar"
6. El chat debería abrirse automáticamente

### 9. Verificar Conversación
1. Deberías ver el mensaje en la ventana de chat
2. La conversación debería aparecer en la lista lateral
3. El avatar debería mostrar "T" (primera letra de testuser2)

## Troubleshooting

### Página en Blanco
1. Abre la consola del navegador (F12)
2. Busca errores en rojo
3. Verifica que el backend esté corriendo
4. Limpia localStorage: `localStorage.clear()`
5. Recarga la página

### Error 401 Unauthorized
- El token ha expirado o es inválido
- Solución: Haz logout y login nuevamente

### Error 404 Not Found
- El usuario destinatario no existe
- Solución: Verifica que el username sea correcto

### Backend no responde
1. Verifica que esté corriendo: `http://localhost:8000`
2. Revisa la terminal del backend por errores
3. Reinicia el backend: `Ctrl+C` y luego `uvicorn app.main:app --reload`

### Frontend no carga
1. Verifica que esté corriendo: `http://localhost:5173`
2. Revisa la terminal del frontend por errores
3. Reinstala dependencias: `npm install`
4. Reinicia el frontend: `Ctrl+C` y luego `npm run dev`

## Verificar Logs del Backend

Los logs deberían mostrar:
```
INFO:     127.0.0.1:XXXXX - "POST /login HTTP/1.1" 200 OK
INFO:     127.0.0.1:XXXXX - "GET /me HTTP/1.1" 200 OK
INFO:     127.0.0.1:XXXXX - "GET /messages/conversations HTTP/1.1" 200 OK
```

Si ves `401 Unauthorized`, significa que el token no es válido.

## Verificar Consola del Navegador

No deberías ver errores. Si ves:
- `Failed to fetch`: El backend no está corriendo
- `401 Unauthorized`: El token es inválido
- `404 Not Found`: La ruta no existe

## Base de Datos

La base de datos SQLite se crea automáticamente en `backend/auth.db`

Para ver los datos:
```bash
cd backend
sqlite3 auth.db
.tables
SELECT * FROM users;
SELECT * FROM messages;
.quit
```
