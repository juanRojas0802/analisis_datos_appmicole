// Archivo: src/modules/auth/dto/auth-response.dto.ts
// Descripción: DTO para respuesta de autenticación

/**
 * Data Transfer Object para respuesta de autenticación
 * Retorna el token JWT y los datos del usuario
 */
export class AuthResponseDto {
  /**
   * Token JWT para futuras solicitudes autenticadas
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  access_token: string;

  /**
   * Datos del usuario autenticado
   */
  usuario: {
    id: string;
    nombre: string;
    apellido: string;
    email: string;
    rol: string;
    institucionId: string;
  };

  /**
   * Tipo de token
   * @example "Bearer"
   */
  token_type: string;

  /**
   * Duración del token en segundos
   */
  expires_in: string;
}
