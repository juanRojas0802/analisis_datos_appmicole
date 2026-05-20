# ✅ Checklist de Deploy en Render

## Pre-Deploy Checklist

- [ ] Código está en GitHub
- [ ] Rama `main` está actualizada
- [ ] Dockerfile existe en backend/
- [ ] package.json tiene `start:prod` script
- [ ] Prisma schema está actualizado
- [ ] Todas las pruebas pasan: `npm test`
- [ ] Build funciona: `npm run build`

## En Render Dashboard

### 1. Base de Datos
- [ ] PostgreSQL creada
- [ ] Base de datos nombrada: `inapp_db`
- [ ] Usuario creado: `inapp_user`
- [ ] URL interna copiada

### 2. Backend Service
- [ ] GitHub conectado
- [ ] Repositorio seleccionado
- [ ] Root Directory: `backend/`
- [ ] Environment: Docker
- [ ] Variables configuradas:
  ```
  NODE_ENV = production
  JWT_SECRET = [GENERADA]
  DATABASE_URL = [INTERNA DE POSTGRESQL]
  PORT = 3000
  ```
- [ ] Build exitoso (ver logs)
- [ ] Servicio en estado "Live"

### 3. Migraciones de Prisma
- [ ] Ejecutadas: `npx prisma migrate deploy`
- [ ] Seed ejecutado: `npx prisma db seed`
- [ ] Tablas creadas en BD

### 4. Frontend
- [ ] Seleccionar: Render o Vercel
- [ ] GitHub conectado
- [ ] Root Directory: `Frontend/`
- [ ] Build Command: `npm run build`
- [ ] Publish Directory: `dist/`
- [ ] Variable configurada:
  ```
  VITE_API_URL = https://inapp-backend-xxxxx.render.com/api/v1
  ```
- [ ] Deploy exitoso

## Verificación de Conectividad

- [ ] Backend responde: `https://inapp-backend-xxxxx.render.com/api/v1`
- [ ] Frontend carga: `https://inapp-frontend-xxxxx.render.com`
- [ ] Frontend puede llamar al backend (sin CORS error)
- [ ] Login funciona en frontend
- [ ] BD tiene datos (seed ejecutado)

## Monitoreo Post-Deploy

- [ ] Revisar Backend Logs regularmente
- [ ] Configurar alertas si es premium
- [ ] Documentar URLs finales
- [ ] Compartir con stakeholders

## Notas Importantes

### ⚠️ Cold Start en Plan Gratuito
- Primer request después de inactividad: 30-50 segundos
- Después de eso: rápido
- Para producción real: upgrade a plan de pago

### ⚠️ Auto-Sleep
- App se pausa después de 15 min sin solicitudes
- Siguiente request la reactiva (con cold start)
- Plan gratuito: comportamiento normal
- Plan pagado: sin auto-sleep

### ✅ Base de Datos
- PostgreSQL en plan gratuito funciona perfecto
- NO tiene auto-sleep
- Datos persistentes
- 90 días de backup

## Después del Deploy

1. **Documentar URLs:**
   ```
   Backend: https://inapp-backend-xxxxx.render.com
   Frontend: https://inapp-frontend-xxxxx.render.com
   ```

2. **Configurar dominio personalizado** (opcional)
   - Render → Backend → Settings → Custom Domain
   - Apunta DNS a Render

3. **Monitoreo Continuo**
   - Revisar logs diarios primeros días
   - Estar atento a errores de conexión

4. **Escalamiento Futuro**
   - Si necesitas mejor performance: upgrade a plan starter ($7/mes)
   - Si necesitas más RAM: upgrade a plan standard ($12/mes)

## Soporte en Render

Problema → Solución:
1. Chequea logs (Backend → Logs)
2. Revisa documentación: render.com/docs
3. Contacta soporte: support@render.com
