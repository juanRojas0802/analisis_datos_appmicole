// Archivo: src/app.module.ts
// Descripción: Módulo principal de la aplicación

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

// Módulos de la aplicación
import { PrismaModule } from '@modules/prisma/prisma.module';
import { AuthModule } from '@modules/auth/auth.module';
import { UsuariosModule } from '@modules/usuarios/usuarios.module';
import { InstitucionesModule } from '@modules/instituciones/instituciones.module';
import { EstudiantesModule } from '@modules/estudiantes/estudiantes.module';
import { AcademicaModule } from '@modules/academica/academica.module';
import { RiesgoModule } from '@modules/riesgo/riesgo.module';
import { AlertasModule } from '@modules/alertas/alertas.module';
import { IntervencionesModule } from '@modules/intervenciones/intervenciones.module';
import { ReportesModule } from '@modules/reportes/reportes.module';
import { AsistenciasModule } from '@modules/asistencias/asistencias.module';
import { CuestionariosModule } from '@modules/cuestionarios/cuestionarios.module';

/**
 * Módulo principal de la aplicación
 * Integra todos los módulos de la aplicación
 * 
 * Módulos incluidos:
 * - PrismaModule: Conexión a la base de datos
 * - AuthModule: Autenticación y autorización
 * - UsuariosModule: Gestión de usuarios
 * - InstitucionesModule: Gestión de instituciones
 * - EstudiantesModule: Gestión de estudiantes
 * - AcademicaModule: Gestión de grados, cursos y años lectivos
 * - RiesgoModule: Gestión de variables de riesgo
 * - AlertasModule: Gestión de alertas
 * - IntervencionesModule: Gestión de intervenciones
 */
@Module({
  imports: [
    // Configurar variables de entorno
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Módulo de Prisma (debe ser importado primero)
    PrismaModule,

    // Módulos de negocio
    AuthModule,
    UsuariosModule,
    InstitucionesModule,
    EstudiantesModule,
    AcademicaModule,
    RiesgoModule,
    AlertasModule,
    IntervencionesModule,
    ReportesModule,
    AsistenciasModule,
    CuestionariosModule,
  ],
})
export class AppModule {}
