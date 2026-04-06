# GUÍA RÁPIDA DE INICIO

## ⚡ 5 Minutos para tener el backend corriendo

### 1. Variables de entorno
```bash
cd backend
cp .env.example .env
```

Edita `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/inapp_db"
JWT_SECRET="tu_clave_super_secreta_cambiar_en_produccion"
```

### 2. Base de datos con Docker
```bash
docker-compose up -d
```

Espera 10 segundos a que PostgreSQL esté listo.

### 3. Instalar dependencias
```bash
npm install
npx prisma generate
```

### 4. Crear base de datos
```bash
npx prisma migrate dev --name init
```

### 5. Llenar datos iniciales (opcional)
```bash
npx prisma db seed
```

### 6. Iniciar servidor
```bash
npm run start:dev
```

Deberías ver:
```
[Nest] 12345 - 01/01/2024, 10:00:00     LOG [NestFactory] Starting Nest application...
[Nest] 12345 - 01/01/2024, 10:00:02     LOG [InstanceLoader] TypeOrmModule dependencies initialized
[Nest] 12345 - 01/01/2024, 10:00:02     LOG [NestFactory] Nest application successfully started
```

## 🧪 Probar que funciona

### Login (copiar-pegar en REST Client o curl)
```
POST http://localhost:3000/api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@institucion.edu.co",
  "password": "admin123"
}
```

Deberías recibir un token JWT como respuesta.

## 📁 Estructura del proyecto

```
backend/
├── src/
│   ├── modules/         ← Módulos de funcionalidad
│   ├── common/          ← Código compartido
│   ├── app.module.ts    ← Módulo principal
│   └── main.ts          ← Punto de entrada
├── prisma/
│   ├── schema.prisma    ← Define la base de datos
│   └── seed.ts          ← Datos iniciales
└── package.json         ← Dependencias
```

## 🔍 Endpoints principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/v1/auth/login` | Obtener token |
| GET | `/api/v1/usuarios` | Listar usuarios |
| GET | `/api/v1/estudiantes` | Listar estudiantes |
| GET | `/api/v1/riesgo/estudiantes/:id/riesgo/:año` | Calcular riesgo |
| POST | `/api/v1/alertas` | Crear alerta |
| POST | `/api/v1/intervenciones` | Crear intervención |

Ver `API-EXAMPLES.rest` para más detalles.

## 🛠️ Comandos útiles

```bash
npm run start:dev       # Desarrollo (recargar automático)
npm run build          # Compilar
npm run test           # Tests
npm run lint           # Revisar código
```

## 🐛 Problemas?

**PostgreSQL no conecta:**
```bash
# Verifica que corra:
docker-compose ps

# Si no está, inicia:
docker-compose up -d
```

**Módulos no encontrados:**
```bash
npm install
npx prisma generate
```

**Puerto 3000 en uso:**
```bash
# Cambiar en main.ts:
await app.listen(3001);
```

## 📚 Documentación completa

- [README.md](./README.md) - Completo
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Arquitectura detallada
- [DEBUGGING.md](./DEBUGGING.md) - Debugging y logs
- [API-EXAMPLES.rest](./API-EXAMPLES.rest) - Ejemplos de API

---

**¿Listo para el siguiente paso?** Ve a integrar con el frontend o consulta la documentación completa.
