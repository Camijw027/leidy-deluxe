# MIAPI

Proyecto con frontend Angular y backend Node.js organizado por capas para gestionar `clientas`.

## Backend

La API quedó estructurada así:

```text
src/
  app.js
  server.js
  config/
  controllers/
  middlewares/
  models/
  routes/
  services/
```

### Tecnologías

- Node.js
- Express
- Base de datos local en JSON
- `crypto.scrypt` para hash de contraseñas
- CORS y parseo JSON

### Variables de entorno

Usa el archivo `.env.example` como referencia:

```env
PORT=3000
CORS_ORIGIN=http://localhost:4200
DB_FILE_PATH=C:\ruta\opcional\database.json
```

### Scripts

```bash
npm run dev
npm start
```

### Endpoints

- `GET /health`
- `GET /api/clientas`
- `GET /api/clientas/:id`
- `POST /api/clientas`
- `POST /api/clientas/login`
- `PUT /api/clientas/:id`
- `PUT /api/clientas/:id/password`
- `DELETE /api/clientas/:id`

### Ejemplo de creación

```json
{
  "nombre": "Ana Maria",
  "edad": 28,
  "telefono": "3001234567",
  "tecnicaFavorita": "Semipermanente",
  "password": "Secreta123"
}
```

### Reglas implementadas

- `telefono` se normaliza a solo dígitos.
- `telefono` es único.
- La contraseña se guarda con hash, no en texto plano.
- Existe login por `telefono + password` para el flujo "Ya soy clienta".
- La API responde con `409` si el teléfono ya existe.
- La API responde con `400` cuando los datos no cumplen validaciones.
- La base se crea sola en `data/database.json` si no existe.

## Frontend

El frontend Angular está en `frontend/` y ya consume la ruta base:

```text
http://localhost:3000/api/clientas
```

## Siguiente paso recomendado

Iniciar el backend con `npm run dev` y luego el frontend con `cd frontend && npm start`.
