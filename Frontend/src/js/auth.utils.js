/**
 * auth.utils.js — Utilidades de autenticación y control de acceso por rol
 * Incluir en todas las páginas protegidas ANTES del script de la página.
 *
 * Uso:
 *   checkAuth()           → redirige a signin si no hay token
 *   getUserRole()         → devuelve 'ADMINISTRADOR' | 'DOCENTE' | 'PSICOORIENTADOR' | null
 *   applyRoleVisibility() → oculta/muestra elementos con data-role="..."
 *
 * Markup:
 *   <button data-role="ADMINISTRADOR">Solo admin</button>
 *   <button data-role="ADMINISTRADOR,PSICOORIENTADOR">Admin o Psico</button>
 */

/** Verifica autenticación. Si no hay token redirige a signin. */
function checkAuth() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = './signin.html';
    return false;
  }
  return true;
}

/** Devuelve el rol del usuario logueado, o null. */
function getUserRole() {
  try {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    return user?.rol || null;
  } catch {
    return null;
  }
}

/** Devuelve el usuario completo del localStorage. */
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
}

/**
 * Oculta los elementos que tienen [data-role] si el rol actual no está en la lista.
 * También resalta en el navbar el nombre/rol del usuario activo.
 */
function applyRoleVisibility() {
  const role = getUserRole();

  // Elementos con data-role="ROL1,ROL2"
  document.querySelectorAll('[data-role]').forEach(el => {
    const allowed = el.dataset.role.split(',').map(r => r.trim());
    if (!allowed.includes(role)) {
      el.style.display = 'none';
    }
  });

  // Mostrar nombre en navbar si existe elemento con id "userDisplayName"
  const nameEl = document.getElementById('userDisplayName');
  if (nameEl) {
    const user = getCurrentUser();
    if (user) {
      const rolLabel = { ADMINISTRADOR: 'Admin', DOCENTE: 'Docente', PSICOORIENTADOR: 'Psico' }[user.rol] || user.rol;
      nameEl.textContent = `${user.nombre} (${rolLabel})`;
    }
  }
}

/**
 * Atajos de verificación de rol:
 */
function isAdmin()  { return getUserRole() === 'ADMINISTRADOR'; }
function isDocente(){ return getUserRole() === 'DOCENTE'; }
function isPsico()  { return getUserRole() === 'PSICOORIENTADOR'; }

// Ejecutar automáticamente al cargar el DOM
document.addEventListener('DOMContentLoaded', () => {
  if (checkAuth()) {
    applyRoleVisibility();
  }
});
