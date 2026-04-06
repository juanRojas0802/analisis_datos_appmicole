# CONTRIBUCIÓN AL PROYECTO

## Tipos de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/) para mantener un historial limpio.

### Formato:
```
<tipo>(<alcance>): <descripción>

<cuerpo del mensaje opcional>

<pie de página opcional>
```

### Tipos permitidos:
- **feat**: Nueva funcionalidad
- **fix**: Corrección de bug
- **docs**: Cambios en documentación
- **style**: Cambios en formato (no afectan el código)
- **refactor**: Cambios en código sin agregar funcionalidad
- **test**: Agregar o actualizar tests
- **chore**: Cambios en build, deps, etc.

### Ejemplos:
```
feat(auth): agregar autenticación con Google
fix(riesgo): corregir cálculo de promedio ponderado
docs(api): actualizar ejemplos de endpoints
ci(docker): mejorar docker-compose para desarrollo
```

## Antes de hacer commit

1. **Testear localmente**
   ```bash
   npm run lint
   npm run test
   npm run build
   ```

2. **Mantener código limpio**
   ```bash
   npm run format
   ```

3. **Revisar cambios**
   ```bash
   git diff
   git status
   ```

## Pull Request

1. Crear rama desde `main`: `git checkout -b feature/descripcion`
2. Hacer commits pequeños y descriptivos
3. Actualizar documentación si es necesario
4. Hacer push: `git push origin feature/descripcion`
5. Abrir Pull Request con descripción clara

## Estructura de carpetas para nuevas features

```
src/modules/nueva-feature/
├── controllers/
│   └── nueva-feature.controller.ts
├── services/
│   └── nueva-feature.service.ts
├── dto/
│   ├── create-nueva-feature.dto.ts
│   └── update-nueva-feature.dto.ts
├── nueva-feature.module.ts
└── index.ts
```

## Estándares de codificación

### Nombres
- Clases: `PascalCase` (UsuariosService)
- Funciones: `camelCase` (obtenerUsuarios)
- Constantes: `UPPER_SNAKE_CASE` (MAX_ATTEMPTS)
- Variables: `camelCase` (nombreEstudiante)

### Documentación
Cada clase y método debe tener JSDoc:

```typescript
/**
 * Obtiene un usuario por su ID
 * @param {string} id - ID del usuario a buscar
 * @returns {Promise<Usuario>} El usuario encontrado
 * @throws {NotFoundException} Si el usuario no existe
 */
async obtenerPorId(id: string): Promise<Usuario> {
  // implementación
}
```

### Validación
Usa DTOs para validar toda entrada:

```typescript
export class CreateUsuarioDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsEnum(Rol)
  rol: Rol;
}
```

### Excepciones
Usa excepciones personalizadas:

```typescript
throw new NotFoundException('Usuario no encontrado');
throw new UnauthorizedException('Credenciales inválidas');
throw new ForbiddenException('Acceso denegado');
throw new ConflictException('Email ya existe');
```

### Tests
Cada servicio debe tener tests:

```bash
src/modules/features/features.service.spec.ts
```

Mínimo 80% coverage.

## Lineas de longitud máxima

- Código: 100 caracteres
- Comentarios: 80 caracteres
- Documentación: 100 caracteres

Configure Prettier y ESLint para enforçarlos automáticamente.

## Review Checklist

Antes de mergear un PR, verificar:

- [ ] Código compila sin errores
- [ ] Tests pasan (100% en archivos modificados)
- [ ] Lint no reporta problemas
- [ ] Código está documentado
- [ ] Cambios en DB están en Prisma schema
- [ ] Variables de entorno nuevas están en .env.example
- [ ] README actualizado si es necesario
- [ ] No hay console.log() en código
- [ ] No hay hardcoded values

## Release Process

1. Actualizar versión en `package.json`
2. Actualizar `CHANGELOG.md`
3. Crear tag: `git tag v1.0.0`
4. Push: `git push --tags`
5. Crear release en GitHub
6. Deploy a producción

## Reportar Bugs

Incluir:
1. Descripción clara del problema
2. Pasos para reproducir
3. Comportamiento esperado vs. actual
4. Logs o screenshots
5. Ambiente (SO, Node version, etc.)

---

**Gracias por contribuir al proyecto!** 🎉
