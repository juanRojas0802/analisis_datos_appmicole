# Componentes Reutilizables - InApp

Este directorio contiene componentes HTML reutilizables del design system de InApp. Cada componente está diseñado para ser independiente pero mantener consistencia visual gracias al SCSS centralizado.

## Componentes Disponibles

### 1. **stat-card.html**
Tarjeta para mostrar estadísticas y métricas.

**Uso:**
```html
<div class="stat-card risk-critical">
  <div class="stat-value">15</div>
  <div class="stat-label">Estudiantes en Riesgo Crítico</div>
</div>
```

**Variantes:**
- `stat-card` - Default (azul primario)
- `stat-card risk-critical` - Rojo crítico
- `stat-card risk-high` - Naranja alto riesgo
- `stat-card risk-medium` - Amarillo riesgo medio
- `stat-card risk-low` - Verde riesgo bajo

---

### 2. **feature-card.html**
Tarjeta para mostrar características o beneficios (Landing page).

**Uso:**
```html
<div class="feature-card">
  <div class="feature-icon">
    <i class="bi bi-lightning-fill"></i>
  </div>
  <h5>Detección Temprana</h5>
  <p>Identifica patrones de deserción antes de que ocurran.</p>
</div>
```

---

### 3. **form-input.html**
Campo de formulario reutilizable con validación.

**Uso:**
```html
<div class="mb-3">
  <label for="email" class="form-label">
    <i class="bi bi-at"></i> Correo
  </label>
  <input 
    id="email" 
    type="email" 
    class="form-control" 
    placeholder="tu@correo.com"
    required
  >
</div>
```

---

### 4. **table.html**
Tabla reutilizable para mostrar datos listados.

**Uso:**
```html
<div class="table-container">
  <table class="table table-hover">
    <thead class="table-light">
      <tr>
        <th>Nombre</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody>
      <!-- Filas dinámicas aquí -->
    </tbody>
  </table>
</div>
```

---

### 5. **chart-card.html**
Contenedor para gráficos (ApexCharts, etc.).

**Uso:**
```html
<div class="chart-card">
  <h6 class="chart-title">Distribución de Grados</h6>
  <div id="chartContainer"></div>
</div>

<script>
  const options = { /* ApexCharts options */ };
  const chart = new ApexCharts(
    document.querySelector("#chartContainer"), 
    options
  );
  chart.render();
</script>
```

---

### 6. **alert.html**
Componente para mostrar alertas y notificaciones del sistema.

**Uso:**
```javascript
showAlert('Cambios guardados exitosamente', 'success');
showAlert('Error al procesar', 'danger');
showAlert('Información importante', 'info');
```

---

## Estructura del Design System

Todos estos componentes utilizan estilos definidos en:
- `/assets/scss/_variables.scss` - Variables (colores, espacios, tipografía)
- `/assets/scss/_custom.scss` - Componentes y estilos personalizados
- `/assets/scss/style.scss` - Punto de entrada SCSS

### Colores del Sistema

```scss
$primary: #0d6efd (Azul)
$risk-critical: #dc3545 (Rojo)
$risk-high: #fd7e14 (Naranja)
$risk-medium: #ffc107 (Amarillo)
$risk-low: #198754 (Verde)
```

### Tipografía

Todos los tipos usan **Poppins** (importada vía Google Fonts):
- Fuente base: Poppins, sans-serif
- Pesos disponibles: 100, 200, 300, 400, 500, 600, 700, 800, 900

---

## Cómo Reutilizar Componentes

### Opción 1: Copiar el HTML
Copiar la estructura HTML del componente y adaptarla a tu necesidad.

### Opción 2: Importar dinámicamente (Avanzado)
```javascript
// En pages/estudiantes.js
fetch('/src/components/stat-card.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('statsContainer').innerHTML += html;
  });
```

### Opción 3: Template Reusable
```html
<template id="statCardTemplate">
  <div class="stat-card">
    <div class="stat-value">0</div>
    <div class="stat-label">Etiqueta</div>
  </div>
</template>

<script>
  const template = document.querySelector('#statCardTemplate');
  const clone = template.content.cloneNode(true);
  document.getElementById('container').appendChild(clone);
</script>
```

---

## Reglas de Consistencia

1. **Siempre usa clases definidas en el SCSS**, nunca styles inline
2. **Para colores**, usa variables de `_variables.scss`
3. **Para espaciamientos**, usa cl ases Bootstrap (mb-3, p-4, etc.)
4. **Para efectos hover**, están incluidos en el SCSS
5. **Mantén la estructura HTML mínima**, el CSS hace el resto

---

## Ventajas del Sistema

✅ **Consistencia Visual** - Todos los componentes se ven iguales
✅ **Mantenimiento Fácil** - Cambiar colores/estilos en un lugar
✅ **Reutilización** - Menos código duplicado
✅ **Escalabilidad** - Agregar nuevas páginas es simple
✅ **Performance** - SCSS compilado es más eficiente que inline styles
✅ **Temas** - Fácil crear variantes de color

---

## Próximos Pasos

- [ ] Crear componentes de navegación reuutilizables.
- [ ] Agregar componentes de modal/diálogo
- [ ] Documentar patrones de validación de formularios
- [ ] Crear guía de accesibilidad (ARIA labels)
