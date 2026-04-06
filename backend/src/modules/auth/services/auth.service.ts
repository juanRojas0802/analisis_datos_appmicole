// Archivo: src/modules/auth/services/auth.service.ts
// Descripción: Servicio de autenticación

import { Injectable } from '@nestjs/common';
import { compare, hash } from 'bcrypt';
import { PrismaService } from '@modules/prisma/prisma.service';
import { UnauthorizedException } from '@common/exceptions/unauthorized.exception';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { LoginDto, SignupDto } from '../dto';
import { JwtTokenService } from './jwt.service';

/**
 * Servicio de autenticación
 * Maneja el login y la generación de tokens JWT
 */
@Injectable()
export class AuthService {
  /**
   * Constructor que inyecta las dependencias necesarias
   */
  constructor(
    private prismaService: PrismaService,
    private jwtService: JwtTokenService,
  ) {}

  /**
   * Autentica un usuario con email y contraseña
   * @param loginDto DTO con email y contraseña
   * @returns Respuesta con token JWT y datos del usuario
   * @throws UnauthorizedException si las credenciales son inválidas
   *
   * @example
   * const respuesta = await this.authService.login({
   *   email: 'usuario@institucion.edu.co',
   *   password: 'miPassword123'
   * });
   */
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Buscar usuario por email
    const usuario = await this.prismaService.usuario.findUnique({
      where: { email },
    });

    if (!usuario) {
      throw new UnauthorizedException(
        'Email o contraseña incorrectos',
      );
    }

    // Verificar que el usuario esté activo
    if (!usuario.activo) {
      throw new UnauthorizedException(
        'El usuario está desactivado',
      );
    }

    // Comparar contraseñas
    const contrasenaValida = await compare(password, usuario.password);

    if (!contrasenaValida) {
      throw new UnauthorizedException(
        'Email o contraseña incorrectos',
      );
    }

    // Actualizar fecha de último acceso
    await this.prismaService.usuario.update({
      where: { id: usuario.id },
      data: { ultimoAcceso: new Date() },
    });

    // Generar token JWT
    const accessToken = this.jwtService.generarToken(
      usuario.id,
      usuario.email,
      usuario.rol,
      usuario.institucionId,
    );

    return {
      access_token: accessToken,
      token_type: 'Bearer',
      expires_in: '7d',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        rol: usuario.rol,
        institucionId: usuario.institucionId,
      },
    };
  }

  /**
   * Registra un nuevo usuario (signup)
   * @param signupDto DTO con datos de registro
   * @returns Respuesta con token JWT y datos del nuevo usuario
   * @throws ConflictException si el email ya existe
   *
   * @example
   * const respuesta = await this.authService.signup({
   *   nombre: 'Juan Pérez',
   *   email: 'juan@institucion.edu.co',
   *   institucion: 'Colegio Técnico',
   *   password: 'miPassword123'
   * });
   */
  async signup(signupDto: SignupDto) {
    const { nombre, apellido, email, institucionId, password } = signupDto;

    // Verificar si el email ya existe
    const usuarioExistente = await this.prismaService.usuario.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      throw new ConflictException(
        'El email ya está registrado en el sistema',
      );
    }

    // Verificar que la institución exista
    const institutionRecord = await this.prismaService.institucion.findUnique({
      where: { id: institucionId },
    });

    if (!institutionRecord) {
      throw new ConflictException(
        'La institución seleccionada no existe',
      );
    }

    // Encriptar contraseña
    const passwordEncriptada = await this.encriptarPassword(password);

    // Crear nuevo usuario
    const nuevoUsuario = await this.prismaService.usuario.create({
      data: {
        nombre,
        apellido: apellido || '',
        email,
        password: passwordEncriptada,
        rol: 'DOCENTE', // Rol por defecto para nuevos usuarios
        activo: true,
        institucionId: institutionRecord.id,
      },
    });

    // Generar token JWT
    const accessToken = this.jwtService.generarToken(
      nuevoUsuario.id,
      nuevoUsuario.email,
      nuevoUsuario.rol,
      nuevoUsuario.institucionId,
    );

    return {
      access_token: accessToken,
      token_type: 'Bearer',
      expires_in: '7d',
      usuario: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        apellido: nuevoUsuario.apellido,
        email: nuevoUsuario.email,
        rol: nuevoUsuario.rol,
        institucionId: nuevoUsuario.institucionId,
      },
    };
  }

  /**
   * Encripta una contraseña
   * @param password Contraseña en texto plano
   * @returns Contraseña encriptada
   *
   * @example
   * const hashed = await this.authService.encriptarPassword('miPassword123');
   */
  async encriptarPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return hash(password, saltRounds);
  }

  /**
   * Valida una contraseña contra su hash
   * @param password Contraseña en texto plano
   * @param passwordHash Hash almacenado
   * @returns true si la contraseña es válida
   */
  async validarPassword(
    password: string,
    passwordHash: string,
  ): Promise<boolean> {
    return compare(password, passwordHash);
  }
}
