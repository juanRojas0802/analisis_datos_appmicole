# GUÍA DE DEBUGGING Y DESARROLLO

## 1. CONFIGURAR DEBUGGER EN VS CODE

### Paso 1: Crear configuración launch.json

Crea o edita `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug NestJS",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "start:debug"],
      "protocol": "inspector",
      "skipFiles": ["<node_internals>/**"],
      "console": "integratedTerminal"
    }
  ]
}
```

### Paso 2: Iniciar debugger

```bash
# En VS Code, presiona F5 o usa:
npm run start:debug
```

## 2. BREAKPOINTS

### Agregar breakpoint
1. Click en el número de línea en tu editor
2. Aparecerá un punto rojo
3. La ejecución se pausará en ese punto

### Inspeccionar variables
Cuando la ejecución esté en pausa:
- Pasa el mouse sobre una variable en el editor
- Usa la ventana "Variables" en el panel de debugging
- Usa la consola de debugging para evaluar expresiones

## 3. LOGS

### Usar logger de NestJS

```typescript
import { Logger } from '@nestjs/common';

@Injectable()
export class MiService {
  private readonly logger = new Logger(MiService.name);

  miMetodo() {
    this.logger.debug('Mensaje de debug');
    this.logger.log('Información');
    this.logger.warn('Advertencia');
    this.logger.error('Error', 'Contexto');
  }
}
```

### Levels de log
- **debug**: Información detallada (no visible en prod)
- **log**: Información general
- **warn**: Advertencias
- **error**: Errores

## 4. TESTING

### Ejecutar tests
```bash
npm run test
npm run test:watch      # Watch mode
npm run test:cov        # Coverage
npm run test:debug      # Con debugger
```

### Estructura de tests
```typescript
describe('MiService', () => {
  let service: MiService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [MiService],
    }).compile();

    service = module.get<MiService>(MiService);
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  it('debería hacer algo', () => {
    const resultado = service.miMetodo();
    expect(resultado).toEqual(esperado);
  });
});
```

## 5. INSPECCIONAR BASE DE DATOS

### Usar Prisma Studio
```bash
npx prisma studio
```

Abrirá una interfaz web en `http://localhost:5555` donde puedes:
- Ver todas las tablas
- Crear, editar, eliminar registros
- Ejecutar queries

## 6. PROBLEMAS COMUNES

### Error: "Cannot find module 'prisma'"
```bash
npm install
npx prisma generate
```

### Error: "ECONNREFUSED 5432"
PostgreSQL no está corriendo:
```bash
# Con Docker:
docker-compose up -d postgres

# O iniciar el servicio PostgreSQL manualmente
```

### Error: "P1000 Can't reach database server"
1. Verifica DATABASE_URL en .env
2. Verifica que PostgreSQL esté corriendo
3. Verifica credenciales

### Error: "Missing environment variables"
```bash
cp .env.example .env
# Edita .env con tus valores
```

## 7. WORKFLOW DE DESARROLLO

### Para nueva feature:
1. Crear rama: `git checkout -b feature/mi-feature`
2. Crear DTO con validaciones
3. Crear Service con lógica
4. Crear Controller con rutas
5. Agregar a Module
6. Escribir tests
7. Probar con Postman/REST Client
8. Hacer commit y push

### Para bugfix:
1. Crear rama: `git checkout -b fix/mi-bug`
2. Escribir test que reproduce el bug
3. Arreglarlo
4. Tests deben pasar
5. Hacer commit y push

## 8. ENVIRONMENT VARIABLES ÚTILES

```bash
# Para desarrollo local
NODE_ENV=development
DEBUG=true  # Hace el logger más verboso

# Para testing
NODE_ENV=test
DATABASE_URL=postgresql://user:pass@localhost:5432/inapp_test

# Para producción
NODE_ENV=production
# Usa valores seguros en variables de entorno
```

## 9. COMANDOS ÚTILES

```bash
# Desarrollo
npm run start:dev        # Watch mode
npm run start:debug      # Con debugger

# Building
npm run build           # Compilar a JavaScript
npm run build:prod      # Release build optimizado

# Testing
npm run test            # Jest
npm run test:watch      # Watch mode
npm run test:cov        # Coverage report

# Validación de código
npm run lint            # ESLint
npm run lint:fix        # Arreglar automáticamente
npm run format          # Prettier

# Base de datos
npx prisma migrate dev --name nombre  # Crear migración
npx prisma migrate deploy            # Aplicar migraciones
npx prisma db seed                   # Llenar base de datos
npx prisma studio                    # UI para inspeccionar DB
```

## 10. INTEGRACIÓN CON FRONTEND

### Configurar CORS (ya está hecho)
En `app.module.ts`:
```typescript
app.enableCors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
});
```

### Headers requeridos en frontend
```typescript
// Todos los requests (excepto login) necesitan:
Authorization: Bearer <token>
Content-Type: application/json
```

### Ejemplo con fetch
```typescript
const token = localStorage.getItem('token');

const response = await fetch('http://localhost:3000/api/v1/usuarios', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
});
```

---

**Tip profesional**: Usa Rest Client extension en VS Code para testear endpoints rápidamente. Ver `API-EXAMPLES.rest`.
