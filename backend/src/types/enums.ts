// Archivo: src/types/enums.ts
// Descripción: Enums compartidos (alternativa a Prisma exports)

/**
 * Roles disponibles en el sistema
 */
export enum Rol {
  ADMINISTRADOR = 'ADMINISTRADOR',
  DOCENTE = 'DOCENTE',
  PSICOORIENTADOR = 'PSICOORIENTADOR',
}

/**
 * Tipo de institución educativa
 */
export enum TipoInstitucion {
  PUBLICA = 'PUBLICA',
  PRIVADA = 'PRIVADA',
}

/**
 * Sexo de una persona
 */
export enum Sexo {
  MASCULINO = 'MASCULINO',
  FEMENINO = 'FEMENINO',
  OTRO = 'OTRO',
}

/**
 * Niveles de riesgo de deserción
 */
export enum NivelRiesgoEnum {
  BAJO = 'BAJO',
  MEDIO = 'MEDIO',
  ALTO = 'ALTO',
  CRITICO = 'CRITICO',
}

/**
 * Tipos de intervención
 */
export enum TipoIntervencion {
  ACADEMICA = 'ACADEMICA',
  FAMILIAR = 'FAMILIAR',
  PSICOLOGICA = 'PSICOLOGICA',
  ECONOMICA = 'ECONOMICA',
  SOCIAL = 'SOCIAL',
  CONVIVENCIA = 'CONVIVENCIA',
}

/**
 * Resultados de intervención
 */
export enum ResultadoIntervencion {
  PENDIENTE = 'PENDIENTE',
  EN_PROCESO = 'EN_PROCESO',
  COMPLETADA = 'COMPLETADA',
  NO_COMPLETADA = 'NO_COMPLETADA',
  CANCELADA = 'CANCELADA',
}
