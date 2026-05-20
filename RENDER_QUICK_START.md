# 🚀 RENDER - Guía Rápida (5 Pasos)

## 1️⃣ Crear Cuenta (2 min)

```
https://render.com → Sign Up → Conecta GitHub
```

---

## 2️⃣ Crear PostgreSQL (3 min)

```
Dashboard → + New → PostgreSQL

Configurar:
├─ Name: inapp-db
├─ Database: inapp_db
├─ User: inapp_user
└─ Region: Ohio

⏳ Esperar 2-3 minutos...
✅ Copiar "Internal Database URL"
```

---

## 3️⃣ Deploy Backend (5 min)

```
Dashboard → + New → Web Service

Conectar repo:
├─ Repository: analisis_datos_appmicole
├─ Root Directory: backend
└─ Branch: main

Configurar:
├─ Name: inapp-backend
├─ Environment: Docker
├─ Region: Ohio
└─ Branch: main

Variables (click Advanced):
├─ NODE_ENV = production
├─ JWT_SECRET = [GENERAR NUEVA]
├─ DATABASE_URL = [PEGAR INTERNA DE POSTGRESQL]
└─ PORT = 3000

💡 Para generar JWT_SECRET:
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

⏳ Build tarda 5-10 minutos...
✅ Ver estado en Logs
```

---

## 4️⃣ Ejecutar Migraciones (2 min)

```
Una vez que Backend esté "Live":

Backend Service → Shell

npm install
npx prisma migrate deploy
npx prisma db seed
```

---

## 5️⃣ Deploy Frontend (3 min)

### Opción A: En Render (más simple)

```
Dashboard → + New → Static Site

├─ Repository: analisis_datos_appmicole
├─ Root Directory: Frontend
├─ Build Command: npm run build
├─ Publish Directory: dist
└─ Branch: main

Variable:
├─ VITE_API_URL = https://inapp-backend-xxxxx.render.com/api/v1
```

### Opción B: En Vercel (más rápido)

```
https://vercel.com → Import Project

├─ Root Directory: Frontend
├─ Framework: Vite

Variable:
├─ VITE_API_URL = https://inapp-backend-xxxxx.render.com/api/v1
```

---

## ✅ Listo!

```
Frontend: https://inapp-frontend-xxxxx.render.com
Backend: https://inapp-backend-xxxxx.render.com
```

---

## ⚠️ Limitaciones Plan Gratuito

```
✅ 100% Gratuito permanente
⚠️ Cold start: 30-50 seg (primer request)
⚠️ Auto-sleep: 15 min inactividad
💚 BD: Funciona perfecta, sin restricciones
```

---

## 🆘 Si hay problemas

1. Revisa Logs: Backend → Logs
2. Verifica DATABASE_URL está correcta
3. Espera 5 min a que PostgreSQL esté lista
4. Reintentar build si falló

---

## URLs Finales

```
Backend: https://inapp-backend-xxxxx.render.com
Frontend: https://inapp-frontend-xxxxx.render.com

Prueba: https://inapp-frontend-xxxxx.render.com
        (intenta hacer login)
```

¡Listo! 🎉
