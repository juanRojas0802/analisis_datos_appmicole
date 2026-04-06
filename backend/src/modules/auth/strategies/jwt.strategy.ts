// Archivo: src/modules/auth/strategies/jwt.strategy.ts
// Descripción: Estrategia JWT para Passport

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Rol } from 'src/types/enums';

/**
 * Interfaz para el payload del JWT
 */
interface JwtPayload {
  sub: string;
  email: string;
  rol: Rol;
  institucionId: string;
}

/**
 * Estrategia JWT para Passport
 * Valida los tokens JWT en las solicitudes autenticadas
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  /**
   * Constructor que configura la estrategia JWT
   * @param configService Servicio de configuración
   */
  constructor(private configService: ConfigService) {
    super({
      // Extraer el token del header Authorization: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // No ignorar la expiración del token
      ignoreExpiration: false,
      // Clave secreta para validar la firma del token
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  /**
   * Valida el payload del JWT
   * Este método se llama automáticamente después de validar la firma
   * @param payload Payload decodificado del JWT
   * @returns Objeto de usuario que se agrega a request.user
   */
  validate(payload: JwtPayload) {
    return {
      id: payload.sub,
      email: payload.email,
      rol: payload.rol,
      institucionId: payload.institucionId,
    };
  }
}
