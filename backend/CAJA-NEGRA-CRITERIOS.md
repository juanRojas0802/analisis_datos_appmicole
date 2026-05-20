# Pruebas de Caja Negra - Criterios de Aceptación

Este documento describe las pruebas de caja negra (End-to-End) del proyecto. A diferencia de caja blanca, estas pruebas **no conocen la lógica interna** y solo verifican que la API responda correctamente.

---

## 1. Autenticación - Signup/Login

### Criterio 1.1: Signup exitoso
**Dado** un usuario no registrado  
**Cuando** envía: `POST /auth/signup` con email, nombre, password válidos y rol  
**Entonces** retorna `201 Created` con:
- `access_token`: string (JWT)
- `user.id`: string
- `user.email`: string  
- `user.rol`: string (ADMINISTRADOR | DOCENTE | COORDINADOR)

**Datos de prueba:**
```json
{
  "nombre": "Admin Prueba",
  "email": "admin@test.com",
  "password": "AdminSecure123!",
  "rol": "ADMINISTRADOR"
}
```

### Criterio 1.2: Signup con email duplicado
**Dado** un email que ya está registrado  
**Cuando** intenta hacer signup con ese email  
**Entonces** retorna `409 Conflict` con mensaje de error

### Criterio 1.3: Signup con password muy corto
**Dado** un password con < 8 caracteres  
**Cuando** envía signup  
**Entonces** retorna `400 Bad Request`

### Criterio 1.4: Login exitoso
**Dado** credenciales válidas (email + password registrados)  
**Cuando** envía: `POST /auth/login`  
**Entonces** retorna `200 OK` con `access_token`

### Criterio 1.5: Login con credenciales incorrectas
**Dado** un email o password inválido  
**Cuando** envía login  
**Entonces** retorna `401 Unauthorized` con mensaje "Credenciales inválidas"

---

## 2. Autorización - Acceso Protegido

### Criterio 2.1: Acceso sin token
**Dado** un endpoint protegido (ej: `/usuarios`)  
**Cuando** lo accesa sin header `Authorization`  
**Entonces** retorna `403 Forbidden`

### Criterio 2.2: Token inválido
**Dado** un token JWT inválido o expirado  
**Cuando** envía: `Authorization: Bearer token_invalido`  
**Entonces** retorna `401 Unauthorized`

### Criterio 2.3: Acceso denegado por rol
**Dado** un usuario con rol DOCENTE  
**Cuando** intenta acceder a endpoint solo ADMIN (ej: `/usuarios`)  
**Entonces** retorna `403 Forbidden` o `401 Unauthorized`

### Criterio 2.4: Acceso permitido con token válido
**Dado** token JWT válido y rol permitido  
**Cuando** accesa endpoint protegido  
**Entonces** retorna `200 OK` con datos

---

## 3. Instituciones - CRUD

### Criterio 3.1: Crear institución
**Dado** datos válidos de institución  
**Cuando** envía: `POST /instituciones`  
**Entonces** retorna `201 Created` con:
- `id`: string (UUID)
- `nombre`: string
- `codigoDane`: string
- `tipo`: string (Pública | Privada)
- `activa`: boolean

### Criterio 3.2: Listar instituciones
**Cuando** envía: `GET /instituciones`  
**Entonces** retorna `200 OK` con array de instituciones

### Criterio 3.3: Obtener institución inexistente
**Cuando** envía: `GET /instituciones/id-inexistente`  
**Entonces** retorna `404 Not Found`

### Criterio 3.4: Actualizar institución
**Cuando** envía: `PATCH /instituciones/:id` con datos válidos  
**Entonces** retorna `200 OK` con institución actualizada

---

## 4. Usuarios - CRUD

### Criterio 4.1: Crear usuario
**Dado** datos válidos (nombre, email, password, rol, institucionId)  
**Cuando** envía: `POST /usuarios`  
**Entonces** retorna `201 Created` con usuario creado (sin password)

### Criterio 4.2: Email único por usuario
**Dado** un email que ya existe en otro usuario  
**Cuando** intenta crear usuario con ese email  
**Entonces** retorna `409 Conflict`

### Criterio 4.3: Listar usuarios
**Cuando** envía: `GET /usuarios` (requiere ADMIN)  
**Entonces** retorna `200 OK` con array de usuarios

### Criterio 4.4: Actualizar usuario
**Cuando** envía: `PATCH /usuarios/:id` con nuevos datos  
**Entonces** retorna `200 OK` con usuario actualizado

### Criterio 4.5: Desactivar usuario
**Cuando** envía: `PATCH /usuarios/:id` con `{activo: false}`  
**Entonces** usuario no puede hacer login

---

## 5. Estudiantes - CRUD

### Criterio 5.1: Crear estudiante
**Dado** datos válidos (nombre, apellido, documento, cursoId)  
**Cuando** envía: `POST /estudiantes`  
**Entonces** retorna `201 Created` con estudiante

### Criterio 5.2: Documento único por institución
**Dado** un documento que ya existe en la institución  
**Cuando** intenta crear estudiante con ese documento  
**Entonces** retorna `409 Conflict`

### Criterio 5.3: Listar estudiantes filtrado por institución
**Cuando** ADMIN envía: `GET /estudiantes?institucionId=inst-1`  
**Entonces** retorna solo estudiantes de esa institución

### Criterio 5.4: Docente ve solo estudiantes de su institución
**Cuando** DOCENTE envía: `GET /estudiantes`  
**Entonces** retorna solo estudiantes de su institución (sin parámetro)

### Criterio 5.5: Eliminar estudiante
**Cuando** envía: `DELETE /estudiantes/:id`  
**Entonces** retorna `200 OK` y estudiante se marca como inactivo

---

## 6. Alertas de Riesgo

### Criterio 6.1: Crear alerta manual
**Dado** estudianteId válido y descripción  
**Cuando** envía: `POST /alertas`  
**Entonces** retorna `201 Created` con alerta creada

### Criterio 6.2: Alerta automática en cuestionario
**Dado** estudiante responde cuestionario con respuestas de riesgo  
**Cuando** porcentaje de riesgo ≥ 50%  
**Entonces** sistema crea alerta automáticamente

### Criterio 6.3: No duplicar alertas
**Dado** una alerta activa del mismo componente/estudiante  
**Cuando** se generaría una nueva alerta  
**Entonces** el sistema no la crea (valida `activa=true`)

### Criterio 6.4: Listar alertas filtradas
**Cuando** envía: `GET /alertas?estudianteId=est-1&nivel=ALTO`  
**Entonces** retorna solo alertas de ese estudiante y nivel

---

## 7. Cuestionarios

### Criterio 7.1: Registrar respuestas exitosamente
**Dado** respuestas válidas para cada pregunta  
**Cuando** envía: `POST /cuestionarios/respuestas`  
**Entonces** retorna `201 Created` con `{guardadas: N}`

### Criterio 7.2: Validar respuesta dentro de opciones
**Dado** una respuesta no en las opciones válidas  
**Cuando** intenta registrar  
**Entonces** retorna `400 Bad Request`

### Criterio 7.3: Obtener respuestas por estudiante
**Cuando** envía: `GET /cuestionarios/respuestas/:estudianteId`  
**Entonces** retorna array de respuestas registradas

---

## 8. Reportes

### Criterio 8.1: Estudiantes en riesgo
**Cuando** envía: `GET /reportes/riesgo`  
**Entonces** retorna objeto con:
```json
{
  "totalEstudiantes": 150,
  "conAlertasAltas": 23,
  "conAlertasCríticas": 5,
  "conRiesgoModerando": 45,
  "estudiantes": [...]
}
```

### Criterio 8.2: Distribución de alertas
**Cuando** envía: `GET /reportes/alertas/distribucion`  
**Entonces** retorna:
```json
{
  "BAJO": 120,
  "MEDIO": 45,
  "ALTO": 23,
  "CRITICO": 5
}
```

### Criterio 8.3: Análisis por curso
**Cuando** envía: `GET /reportes/analisis?cursoId=curso-1`  
**Entonces** retorna estadísticas del curso (cobertura cuestionarios, etc.)

---

## 9. Validación de Errores

### Criterio 9.1: Email inválido
**Cuando** envía email con formato incorrecto  
**Entonces** retorna `400 Bad Request`

### Criterio 9.2: Campo requerido faltante
**Cuando** falta un campo obligatorio en POST/PATCH  
**Entonces** retorna `400 Bad Request` con detalles del campo

### Criterio 9.3: Endpoint no existente
**Cuando** envía request a `/ruta-inexistente`  
**Entonces** retorna `404 Not Found`

### Criterio 9.4: JSON malformado
**Cuando** envía JSON con sintaxis incorrecta  
**Entonces** retorna `400 Bad Request`

---

## Matriz de Cobertura (Status HTTP)

| Status | Significado | Ejemplos |
|---|---|---|
| 200 | OK - Operación exitosa | GET, actualización exitosa |
| 201 | Created - Recurso creado | POST de nuevo usuario |
| 400 | Bad Request - Validación | Email inválido, campo faltante |
| 401 | Unauthorized - Sin autenticación | Token inválido/faltante |
| 403 | Forbidden - Sin autorización | Usuario no tiene permisos |
| 404 | Not Found - Recurso no existe | ID inválido |
| 409 | Conflict - Duplicado | Email o documento existe |
| 500 | Server Error | Error interno del servidor |

---

## Cómo Ejecutar las Pruebas

### Opción 1: REST Client (VSCode)
```
1. Abrir: backend/CAJA-NEGRA-TESTS.rest
2. Instalar extensión "REST Client"
3. Hacer click en "Send Request" en cada caso
4. Ver respuesta en el panel Response
```

### Opción 2: Pruebas Automatizadas (Jest E2E)
```bash
cd backend
npm install axios  # si no está instalado
npx jest --testPathPattern="e2e"
```

### Opción 3: Postman/Insomnia
```
1. Importar colección desde CAJA-NEGRA-TESTS.rest
2. Configurar variables (tokens, IDs)
3. Ejecutar requests secuencialmente
```

---

## Flujo Recomendado para Pruebas Manuales

1. **Login**: Obtener token admin
2. **Crear institución**: Copiar ID
3. **Crear usuario docente**: Asociar a institución
4. **Crear curso**: Asociar a institución
5. **Crear estudiante**: Asociar a curso
6. **Registrar cuestionario**: Generar alertas automáticas
7. **Verificar alertas**: Comprobar que se crearon
8. **Ver reporte**: Confirmar en reportes/riesgo

---

## Criterios de Éxito

✅ Todos los status HTTP corresponden a los esperados  
✅ Las respuestas contienen todos los campos requeridos  
✅ Las validaciones funcionan correctamente (400 errores)  
✅ La autorización funciona (403 sin permisos)  
✅ Los datos se persisten (crear → obtener)  
✅ Las relaciones entre tablas funcionan (institución → usuarios → estudiantes)  
✅ El flujo de alertas se genera automáticamente  
✅ Los reportes contienen datos correctos  

