# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Cómo correr el frontend de login

1. Instala dependencias dentro de `frontend`:
   - `npm install`
2. Ejecuta el servidor de desarrollo (Vite):
   - `npm run dev`
3. Abre `http://localhost:5173` (o la dirección que indique Vite).

## Cómo correr los tests

### Tests unitarios y de integración (Frontend)
- `npm run test` (ejecuta Vitest)
- `npm run test:ui` (si tienes UI configurada)

### Tests unitarios (Backend)
- Desde `backend`: `pytest tests/test_auth.py`
- Para integración: `pytest tests/test_integration.py`

## Qué hace esta UI

- Componente de `Login` en `src/components/Login.jsx`
- Componente de `Register` en `src/components/Register.jsx`
- Componente principal `App` en `src/App.jsx` (agregado)
- Servicio de llamadas a la API en `src/services/auth.js`

## Prueba de clases y flujo en Python (ruta raíz)

En la raíz del proyecto (`test_flow.py`) hay un flujo de pruebas con `pytest`:

- `AuthService` implementa registro y login.
- `User` representa un usuario.

Ejecutar:

- `pytest test_flow.py`

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
