/**
 * Servicio API - Integración con Backend
 * URL Base: http://localhost:3000/api/v1
 */

class ApiService {
  constructor() {
    this.baseURL = this.getBaseURL();
    this.token = localStorage.getItem('token') || null;
  }

  /**
   * Obtener la URL base de la API según el entorno
   */
  getBaseURL() {
    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    return isDev ? 'http://localhost:3000/api/v1' : 'https://api.appmicole.com/api/v1';
  }

  /**
   * Obtener headers con autenticación
   */
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    const token = localStorage.getItem('token') || this.token;
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  /**
   * Hacer solicitud HTTP
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const defaultOptions = {
      method: options.method || 'GET',
      headers: this.getHeaders(),
      ...options,
    };

    // Si hay body, convertir a JSON
    if (options.body && typeof options.body === 'object') {
      defaultOptions.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, defaultOptions);
      
      // Intentar parsear como JSON
      let data;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }
      
      if (!response.ok) {
        if (response.status === 401) {
          // Token expirado, limpiar datos
          this.logout();
          window.location.href = './signin.html';
        }
        const errorMessage = data.message || data || `HTTP Error: ${response.status}`;
        throw new Error(errorMessage);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // ==================== AUTH ====================

  /**
   * POST /auth/login
   */
  async login(email, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: { email, password },
    });

    // Guardar token y usuario
    if (data.access_token) {
      localStorage.setItem('token', data.access_token);
      this.token = data.access_token;
    }
    
    if (data.usuario) {
      localStorage.setItem('user', JSON.stringify(data.usuario));
    }

    return data;
  }

  /**
   * POST /auth/signup - Registrar nuevo usuario
   */
  async signup(userData) {
    const data = await this.request('/auth/signup', {
      method: 'POST',
      body: userData,
    });
    
    // Guardar token e info de usuario en localStorage
    if (data.access_token) {
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.usuario));
      this.token = data.access_token;
    }
    
    return data;
  }

  /**
   * Cerrar sesión
   */
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.token = null;
    window.location.href = './landing.html';
  }

  /**
   * Verificar si está autenticado
   */
  isAuthenticated() {
    return !!this.token;
  }

  // ==================== REPORTES ====================

  /**
   * GET /reportes/estadisticas
   */
  async obtenerEstadisticas() {
    return await this.request('/reportes/estadisticas');
  }

  /**
   * GET /reportes/distribucion-grados
   */
  async obtenerDistribucionGrados() {
    return await this.request('/reportes/distribucion-grados');
  }

  /**
   * GET /reportes/alertas
   */
  async obtenerDistribucionAlertas() {
    return await this.request('/reportes/alertas');
  }

  /**
   * GET /reportes/riesgo-critico
   */
  async obtenerEstudiantesRiesgoCritico() {
    return await this.request('/reportes/riesgo-critico');
  }

  /**
   * GET /reportes/intervenciones
   */
  async obtenerIntervenciones() {
    return await this.request('/reportes/intervenciones');
  }

  /**
   * GET /reportes/componentes-riesgo
   */
  async obtenerComponentesRiesgo() {
    return await this.request('/reportes/componentes-riesgo');
  }

  /**
   * GET /reportes/evolucion-alertas
   */
  async obtenerEvolucionAlertas() {
    return await this.request('/reportes/evolucion-alertas');
  }

  /**
   * GET /reportes/dashboard - DASHBOARD COMPLETO
   */
  async obtenerDashboard() {
    return await this.request('/reportes/dashboard');
  }

  /**
   * GET /reportes/estadisticas - Estadísticas generales
   */
  async obtenerEstadisticasGenerales() {
    return await this.request('/reportes/estadisticas');
  }

  /**
   * GET /alertas - Alertas activas de la institución
   */
  async obtenerAlertasActivas() {
    return await this.request('/alertas');
  }

  /**
   * GET /usuarios
   */
  async obtenerUsuarios() {
    return await this.request('/usuarios');
  }

  /**
   * GET /usuarios/:id
   */
  async obtenerUsuario(id) {
    return await this.request(`/usuarios/${id}`);
  }

  // ==================== INSTITUCIONES ====================

  /**
   * GET /instituciones
   */
  async obtenerInstituciones() {
    return await this.request('/instituciones');
  }

  /**
   * GET /instituciones/:id
   */
  async obtenerInstitucion(id) {
    return await this.request(`/instituciones/${id}`);
  }

  /**
   * POST /instituciones
   */
  async crearInstitucion(data) {
    return await this.request('/instituciones', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * PUT /instituciones/:id
   */
  async actualizarInstitucion(id, data) {
    return await this.request(`/instituciones/${id}`, {
      method: 'PUT',
      body: data,
    });
  }

  /**
   * DELETE /instituciones/:id
   */
  async eliminarInstitucion(id) {
    return await this.request(`/instituciones/${id}`, {
      method: 'DELETE',
    });
  }

  // ==================== ESTUDIANTES ====================

  /**
   * GET /estudiantes
   * @param {string|null} institucionId - Filtrar por institución (solo ADMIN)
   */
  async obtenerEstudiantes(institucionId = null) {
    const query = institucionId ? `?institucionId=${institucionId}` : '';
    return await this.request(`/estudiantes${query}`);
  }

  /**
   * GET /estudiantes/:id
   */
  async obtenerEstudiante(id) {
    return await this.request(`/estudiantes/${id}`);
  }

  /**
   * POST /estudiantes
   */
  async crearEstudiante(data) {
    return await this.request('/estudiantes', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * PUT /estudiantes/:id
   */
  async actualizarEstudiante(id, data) {
    return await this.request(`/estudiantes/${id}`, {
      method: 'PUT',
      body: data,
    });
  }

  /**
   * DELETE /estudiantes/:id
   */
  async eliminarEstudiante(id) {
    return await this.request(`/estudiantes/${id}`, {
      method: 'DELETE',
    });
  }

  // ==================== ACUDIENTES ====================

  /**
   * GET /estudiantes/:estudianteId/acudientes
   */
  async obtenerAcudientes(estudianteId) {
    return await this.request(`/estudiantes/${estudianteId}/acudientes`);
  }

  /**
   * POST /estudiantes/:estudianteId/acudientes
   */
  async crearAcudiente(estudianteId, data) {
    return await this.request(`/estudiantes/${estudianteId}/acudientes`, {
      method: 'POST',
      body: data,
    });
  }

  /**
   * PUT /estudiantes/acudientes/:acudienteId
   */
  async actualizarAcudiente(acudienteId, data) {
    return await this.request(`/estudiantes/acudientes/${acudienteId}`, {
      method: 'PUT',
      body: data,
    });
  }

  /**
   * DELETE /estudiantes/acudientes/:acudienteId
   */
  async eliminarAcudiente(acudienteId) {
    return await this.request(`/estudiantes/acudientes/${acudienteId}`, {
      method: 'DELETE',
    });
  }

  // ==================== ALERTAS ====================

  /**
   * GET /alertas
   */
  async obtenerAlertas() {
    return await this.request('/alertas');
  }

  /**
   * GET /alertas/:id
   */
  async obtenerAlerta(id) {
    return await this.request(`/alertas/${id}`);
  }

  // ==================== INTERVENCIONES ====================

  /**
   * GET /intervenciones
   */
  async obtenerTodasIntervenciones() {
    return await this.request('/intervenciones');
  }

  /**
   * GET /intervenciones/estudiante/:estudianteId
   */
  async obtenerIntervencionesEstudiante(estudianteId) {
    return await this.request(`/intervenciones/estudiante/${estudianteId}`);
  }

  /**
   * POST /intervenciones
   */
  async crearIntervencion(data) {
    return await this.request('/intervenciones', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * PUT /intervenciones/:id
   */
  async actualizarIntervencion(id, data) {
    return await this.request(`/intervenciones/${id}`, {
      method: 'PUT',
      body: data,
    });
  }

  /**
   * PUT /intervenciones/:id/completar
   */
  async completarIntervencion(id, observaciones) {
    return await this.request(`/intervenciones/${id}/completar`, {
      method: 'PUT',
      body: { observaciones },
    });
  }

  // ==================== ACADEMICA ====================

  /**
   * GET /academica/grados
   */
  async obtenerGrados() {
    return await this.request('/academica/grados');
  }

  /**
   * GET /academica/cursos
   */
  async obtenerCursos() {
    return await this.request('/academica/cursos');
  }

  /**
   * POST /academica/cursos
   */
  async crearCurso(data) {
    return await this.request('/academica/cursos', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * GET /academica/anos-lectivos
   */
  async obtenerAnosLectivos() {
    return await this.request('/academica/anos-lectivos');
  }

  // ==================== USUARIOS ====================

  /**
   * POST /usuarios
   */
  async crearUsuario(data) {
    return await this.request('/usuarios', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * PUT /usuarios/:id
   */
  async actualizarUsuario(id, data) {
    return await this.request(`/usuarios/${id}`, {
      method: 'PUT',
      body: data,
    });
  }

  /**
   * DELETE /usuarios/:id
   */
  async eliminarUsuario(id) {
    return await this.request(`/usuarios/${id}`, {
      method: 'DELETE',
    });
  }

  // ==================== RIESGO ====================

  /**
   * GET /riesgo/componentes
   */
  async obtenerComponentes() {
    return await this.request('/riesgo/componentes');
  }

  /**
   * GET /riesgo/componentes/:id
   */
  async obtenerComponente(id) {
    return await this.request(`/riesgo/componentes/${id}`);
  }

  /**
   * POST /riesgo/componentes
   */
  async crearComponente(data) {
    return await this.request('/riesgo/componentes', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * GET /riesgo/variables
   */
  async obtenerVariables() {
    return await this.request('/riesgo/variables');
  }

  /**
   * GET /riesgo/componentes/:componenteId/variables
   */
  async obtenerVariablesPorComponente(componenteId) {
    return await this.request(`/riesgo/componentes/${componenteId}/variables`);
  }

  /**
   * POST /riesgo/variables
   */
  async crearVariable(data) {
    return await this.request('/riesgo/variables', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * POST /riesgo/valores
   */
  async registrarValorVariable(data) {
    return await this.request('/riesgo/valores', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * GET /riesgo/estudiantes/:estudianteId/valores/:anioLectivoId
   */
  async obtenerValoresEstudiante(estudianteId, anioLectivoId) {
    return await this.request(`/riesgo/estudiantes/${estudianteId}/valores/${anioLectivoId}`);
  }

  /**
   * GET /riesgo/estudiantes/:estudianteId/riesgo/:anioLectivoId
   */
  async calcularRiesgoEstudiante(estudianteId, anioLectivoId) {
    return await this.request(`/riesgo/estudiantes/${estudianteId}/riesgo/${anioLectivoId}`);
  }

  // ==================== ASISTENCIAS ====================

  /**
   * POST /asistencias/registro — Registrar asistencia masiva de un curso
   * @param {object} data - { cursoId, fecha, anioLectivoId, registros[] }
   */
  async registrarAsistencia(data) {
    return await this.request('/asistencias/registro', {
      method: 'POST',
      body: data,
    });
  }

  /**
   * GET /asistencias/curso/:cursoId?fecha= — Asistencia de un curso en una fecha
   */
  async obtenerAsistenciaCurso(cursoId, fecha) {
    return await this.request(`/asistencias/curso/${cursoId}?fecha=${fecha}`);
  }

  /**
   * GET /asistencias/curso/:cursoId — Historial completo del curso (con filtro opcional de año)
   */
  async obtenerAsistenciaCursoHistorial(cursoId, anioLectivoId = '') {
    const query = anioLectivoId ? `?anioLectivoId=${anioLectivoId}` : '';
    return await this.request(`/asistencias/curso/${cursoId}${query}`);
  }

  /**
   * GET /asistencias/estudiante/:estudianteId — Historial de un estudiante
   */
  async obtenerHistorialAsistenciaEstudiante(estudianteId) {
    return await this.request(`/asistencias/estudiante/${estudianteId}`);
  }

  /**
   * GET /asistencias/resumen/:cursoId — Resumen estadístico
   */
  async obtenerResumenAsistencia(cursoId, anioLectivoId = '') {
    const query = anioLectivoId ? `?anioLectivoId=${anioLectivoId}` : '';
    return await this.request(`/asistencias/resumen/${cursoId}${query}`);
  }

  /**
   * GET /academica/anos-lectivos — alias para compatibilidad
   */
  async obtenerAniosLectivos() {
    return await this.obtenerAnosLectivos();
  }

  /**
   * GET /estudiantes?cursoId=
   */
  async obtenerEstudiantesPorCurso(cursoId) {
    return await this.request(`/estudiantes?cursoId=${cursoId}`);
  }

  // ==================== CUESTIONARIOS ====================

  /**
   * POST /cuestionarios/preguntas — Crear pregunta
   */
  async crearPregunta(datos) {
    return await this.request('/cuestionarios/preguntas', { method: 'POST', body: JSON.stringify(datos) });
  }

  /**
   * GET /cuestionarios/preguntas/por-componente — Preguntas agrupadas por componente
   */
  async obtenerPreguntasPorComponente() {
    return await this.request('/cuestionarios/preguntas/por-componente');
  }

  /**
   * GET /cuestionarios/preguntas?componenteId= — Preguntas planas (con filtro opcional)
   */
  async obtenerPreguntas(componenteId = '') {
    const q = componenteId ? `?componenteId=${componenteId}` : '';
    return await this.request(`/cuestionarios/preguntas${q}`);
  }

  /**
   * PUT /cuestionarios/preguntas/:id — Actualizar pregunta
   */
  async actualizarPregunta(id, datos) {
    return await this.request(`/cuestionarios/preguntas/${id}`, { method: 'PUT', body: JSON.stringify(datos) });
  }

  /**
   * DELETE /cuestionarios/preguntas/:id — Desactivar pregunta
   */
  async eliminarPregunta(id) {
    return await this.request(`/cuestionarios/preguntas/${id}`, { method: 'DELETE' });
  }

  /**
   * POST /cuestionarios/respuestas — Guardar respuestas de un estudiante
   */
  async registrarRespuestas(datos) {
    return await this.request('/cuestionarios/respuestas', { method: 'POST', body: JSON.stringify(datos) });
  }

  /**
   * GET /cuestionarios/respuestas/estudiante/:id?anioLectivoId= — Respuestas de un estudiante
   */
  async obtenerRespuestasEstudiante(estudianteId, anioLectivoId) {
    return await this.request(`/cuestionarios/respuestas/estudiante/${estudianteId}?anioLectivoId=${anioLectivoId}`);
  }

  /**
   * GET /cuestionarios/analisis/curso/:cursoId?anioLectivoId= — Análisis del curso
   */
  async obtenerAnalisisCurso(cursoId, anioLectivoId) {
    return await this.request(`/cuestionarios/analisis/curso/${cursoId}?anioLectivoId=${anioLectivoId}`);
  }
}

// Exportar instancia singleton
const apiService = new ApiService();
