// Archivo: src/modules/auth/auth.module.ts
// Descripción: Módulo de autenticación

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { AuthService, JwtTokenService } from './services';
import { AuthController } from './controllers';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RolesGuard } from './guards';

/**
 * Módulo de autenticación
 * Proporciona servicios, controladores y guards para la autenticación JWT
 * Incluye:
 * - Autenticación con email y contraseña
 * - Generación de tokens JWT
 * - Validación de tokens JWT
 * - Guards para proteger endpoints
 * - Decoradores para roles
 */
@Module({
  imports: [
    // Importar módulo de Prisma para acceso a la base de datos
    PrismaModule,
    // Importar módulo de Passport
    PassportModule,
    // Configurar módulo de JWT
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRATION') || '7d',
        },
      }),
    }),
  ],
  providers: [
    // Servicios
    AuthService,
    JwtTokenService,
    // Estrategias
    JwtStrategy,
    // Guards
    RolesGuard,
  ],
  controllers: [
    // Controladores
    AuthController,
  ],
  exports: [
    // Exportar servicios para uso en otros módulos
    AuthService,
    JwtTokenService,
  ],
})
export class AuthModule {}
