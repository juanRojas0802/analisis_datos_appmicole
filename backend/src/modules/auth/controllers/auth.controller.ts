// Archivo: src/modules/auth/controllers/auth.controller.ts
// Descripción: Controlador para autenticación

import { Body, Controller, Post } from '@nestjs/common';
import { LoginDto, SignupDto } from '../dto';
import { AuthService } from '../services';

/**
 * Controlador para autenticación
 * Maneja los endpoints de login y signup
 *
 * Rutas:
 * - POST /auth/login - Autenticar usuario
 * - POST /auth/signup - Registrar nuevo usuario
 */
@Controller('auth')
export class AuthController {
  /**
   * Constructor que inyecta el servicio de autenticación
   * @param authService Servicio de autenticación
   */
  constructor(private authService: AuthService) {}

  /**
   * Login de usuario
   * Autentica un usuario y retorna un token JWT
   *
   * @param loginDto Credenciales del usuario
   * @returns Token JWT y datos del usuario
   *
   * @example
   * POST /auth/login
   * {
   *   "email": "usuario@institucion.edu.co",
   *   "password": "miPassword123"
   * }
   *
   * Respuesta:
   * {
   *   "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
   *   "token_type": "Bearer",
   *   "expires_in": "7d",
   *   "usuario": {
   *     "id": "user-123",
   *     "nombre": "Juan",
   *     "apellido": "Pérez",
   *     "email": "usuario@institucion.edu.co",
   *     "rol": "DOCENTE",
   *     "institucionId": "inst-456"
   *   }
   * }
   */
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto);
  }

  /**
   * Registro de nuevo usuario (signup)
   * Crea un nuevo usuario y retorna un token JWT
   * NO requiere autenticación
   *
   * @param signupDto Datos de registro del usuario
   * @returns Token JWT y datos del nuevo usuario
   *
   * @example
   * POST /auth/signup
   * {
   *   "nombre": "Juan Pérez",
   *   "email": "juan@institucion.edu.co",
   *   "institucion": "Colegio Técnico Comercial",
   *   "password": "miPassword123"
   * }
   *
   * Respuesta:
   * {
   *   "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
   *   "token_type": "Bearer",
   *   "expires_in": "7d",
   *   "usuario": {
   *     "id": "user-123",
   *     "nombre": "Juan Pérez",
   *     "apellido": "",
   *     "email": "juan@institucion.edu.co",
   *     "rol": "DOCENTE",
   *     "institucionId": "inst-456"
   *   }
   * }
   */
  @Post('signup')
  async signup(@Body() signupDto: SignupDto) {
    return await this.authService.signup(signupDto);
  }
}
