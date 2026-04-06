// Archivo: src/modules/usuarios/services/usuarios.service.ts
// Descripción: Servicio de usuarios

import { Injectable } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { ConflictException } from '@common/exceptions/conflict.exception';
import { NotFoundException } from '@common/exceptions/not-found.exception';
import { CreateUsuarioDto, UpdateUsuarioDto } from '../dto';
import { AuthService } from '@modules/auth/services';

/**
 * Servicio de usuarios
 * CRUD completo para gestionar usuarios
 */
@Injectable()
export class UsuariosService {
  /**
   * Constructor que inyecta las dependencias
   */
  constructor(
    private prismaService: PrismaService,
    private authService: AuthService,
  ) {}

  /**
   * Crea un nuevo usuario
   * @param dto Datos del usuario
   * @param institucionId ID de la institución
   * @returns Usuario creado
   * @throws ConflictException si el email ya existe
   */
  async crear(dto: CreateUsuarioDto, institucionId: string) {
    // Verificar que el email no exista
    const usuarioExistente = await this.prismaService.usuario.findUnique({
      where: { email: dto.email },
    });

    if (usuarioExistente) {
      throw new ConflictException('El email ya está registrado');
    }

    // Encriptar contraseña
    const passwordEncriptada = await this.authService.encriptarPassword(
      dto.password,
    );

    // Crear usuario
    const usuario = await this.prismaService.usuario.create({
      data: {
        nombre: dto.nombre,
        apellido: dto.apellido,
        email: dto.email,
        password: passwordEncriptada,
        rol: dto.rol,
        institucionId: institucionId,
        activo: true,
      },
    });

    // Retornar usuario sin contraseña
    return this.formatoSalidaUsuario(usuario);
  }

  /**
   * Obtiene todos los usuarios de una institución
   * @param institucionId ID de la institución
   * @returns Lista de usuarios
   */
  async obtenerTodos(institucionId: string) {
    const usuarios = await this.prismaService.usuario.findMany({
      where: { institucionId },
      select: {
        id: true,
        nombre: true,
        apellido: true,
        email: true,
        rol: true,
        activo: true,
        fechaCreacion: true,
        fechaActualizacion: true,
        ultimoAcceso: true,
      },
    });

    return usuarios;
  }

  /**
   * Obtiene un usuario por ID
   * @param id ID del usuario
   * @returns Usuario encontrado
   * @throws NotFoundException si no existe
   */
  async obtenerPorId(id: string) {
    const usuario = await this.prismaService.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        nombre: true,
        apellido: true,
        email: true,
        rol: true,
        activo: true,
        institucionId: true,
        fechaCreacion: true,
        fechaActualizacion: true,
        ultimoAcceso: true,
      },
    });

    if (!usuario) {
      throw new NotFoundException('Usuario');
    }

    return usuario;
  }

  /**
   * Actualiza un usuario
   * @param id ID del usuario
   * @param dto Datos a actualizar
   * @returns Usuario actualizado
   * @throws NotFoundException si no existe
   * @throws ConflictException si el email ya existe
   */
  async actualizar(id: string, dto: UpdateUsuarioDto) {
    // Obtener usuario actual
    const usuarioActual = await this.prismaService.usuario.findUnique({
      where: { id },
    });

    if (!usuarioActual) {
      throw new NotFoundException('Usuario');
    }

    // Si se intenta cambiar el email, verificar que no exista
    if (dto.email && dto.email !== usuarioActual.email) {
      const usuarioExistente = await this.prismaService.usuario.findUnique({
        where: { email: dto.email },
      });

      if (usuarioExistente) {
        throw new ConflictException('El email ya está registrado');
      }
    }

    // Encriptar contraseña si se proporciona
    let passwordEncriptada;
    if (dto.password) {
      passwordEncriptada = await this.authService.encriptarPassword(
        dto.password,
      );
    }

    // Actualizar usuario
    const usuarioActualizado = await this.prismaService.usuario.update({
      where: { id },
      data: {
        ...(dto.nombre !== undefined && { nombre: dto.nombre }),
        ...(dto.apellido !== undefined && { apellido: dto.apellido }),
        ...(dto.email !== undefined && { email: dto.email }),
        ...(passwordEncriptada && { password: passwordEncriptada }),
        ...(dto.rol !== undefined && { rol: dto.rol }),
        ...(dto.activo !== undefined && { activo: dto.activo }),
      },
    });

    return this.formatoSalidaUsuario(usuarioActualizado);
  }

  /**
   * Elimina un usuario
   * @param id ID del usuario
   * @throws NotFoundException si no existe
   */
  async eliminar(id: string) {
    // Verificar que existe
    const usuario = await this.prismaService.usuario.findUnique({
      where: { id },
    });

    if (!usuario) {
      throw new NotFoundException('Usuario');
    }

    // Eliminar usuario (soft delete por seguridad)
    await this.prismaService.usuario.update({
      where: { id },
      data: { activo: false },
    });
  }

  /**
   * Formatea la salida del usuario sin sensibles
   * @param usuario Usuario a formatear
   * @returns Usuario formateado
   */
  private formatoSalidaUsuario(usuario: any) {
    const { password, ...usuarioContraseña } = usuario;
    return usuarioContraseña;
  }
}
