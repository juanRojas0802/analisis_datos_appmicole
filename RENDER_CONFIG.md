# Configuración Render para Backend

## Valores a usar en Render Dashboard

```
Name: inapp-backend
Environment: Docker
Root Directory: backend/
Build Command: (vacío - usa Dockerfile)
Start Command: npm run start:prod
Region: Ohio (o la más cercana a ti)
Branch: main

Variables de Entorno:
  NODE_ENV=production
  JWT_SECRET=GENERAR_NUEVA_CLAVE_FUERTE
  DATABASE_URL=[COPIAR DE POSTGRESQL SERVICE]
  PORT=3000
```

## PostgreSQL Service

```
Name: inapp-db
Region: Ohio
Database: inapp_db
User: inapp_user

(Render genera password automáticamente)
```

## Frontend (en Render)

```
Name: inapp-frontend
Environment: Static Site (o Node)
Root Directory: Frontend/
Build Command: npm run build
Publish Directory: dist
Branch: main

Variables:
  VITE_API_URL=https://inapp-backend-xxxxx.render.com/api/v1
```

## URLs después del deploy

```
Backend: https://inapp-backend-xxxxx.render.com
Frontend: https://inapp-frontend-xxxxx.render.com
Database: PostgreSQL manejada por Render
```

## Notas Importantes

1. **DATABASE_URL**: Usa la URL INTERNA (no la externa)
2. **JWT_SECRET**: Genera con crypto y NO la hagas pública
3. **CORS**: main.ts ya está configurado para producción
4. **Migraciones**: Ejecuta `npx prisma migrate deploy` después del primer deploy
