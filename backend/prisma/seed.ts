// Archivo: prisma/seed.ts
// Descripción: Script para popular la base de datos con datos iniciales
// Meta: 150 estudiantes, 5 usuarios, 15+ intervenciones, mismos componentes de riesgo

import { PrismaClient, Rol, TipoInstitucion, Sexo, NivelRiesgoEnum, TipoIntervencion, ResultadoIntervencion } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seeding de datos...');

  // Limpiar datos existentes (orden inverso de dependencias FK)
  console.log('🧹 Limpiando datos anteriores...');
  await prisma.valorVariableEstudiante.deleteMany();
  await prisma.intervencion.deleteMany();
  await prisma.alerta.deleteMany();
  await prisma.acudiente.deleteMany();
  await prisma.estudiante.deleteMany();
  await prisma.variableRiesgo.deleteMany();
  await prisma.componenteRiesgo.deleteMany();
  await prisma.nivelRiesgo.deleteMany();
  await prisma.curso.deleteMany();
  await prisma.grado.deleteMany();
  await prisma.anioLectivo.deleteMany();
  await prisma.usuario.deleteMany();
  await prisma.institucion.deleteMany();
  console.log('✅ Base de datos limpiada');

  // Crear institución
  const institucion = await prisma.institucion.create({
    data: {
      nombre: 'Colegio Técnico Comercial San Rafael',
      codigoDane: '205001001000',
      tipo: TipoInstitucion.PUBLICA,
      direccion: 'Carrera 5 # 12-34, Bogotá',
      telefono: '+57 1 2345678',
      activa: true,
    },
  });

  console.log(`✅ Institución creada: ${institucion.nombre}`);

  // Crear usuarios (5 en total)
  const passAdmin     = await bcrypt.hash('Admin123!', 10);
  const passDocente   = await bcrypt.hash('Docente123!', 10);
  const passPsico     = await bcrypt.hash('Psico123!', 10);
  const passOldAdmin  = await bcrypt.hash('admin123', 10);
  const passDocente2  = await bcrypt.hash('Docente2023!', 10);

  const usuarioAdmin = await prisma.usuario.create({
    data: {
      nombre: 'Juan Felipe',
      apellido: 'Administrador',
      email: 'juanf@appmicole.com',
      password: passAdmin,
      rol: Rol.ADMINISTRADOR,
      institucionId: institucion.id,
      activo: true,
    },
  });

  const usuarioAdmin2 = await prisma.usuario.create({
    data: {
      nombre: 'Admin',
      apellido: 'Sistema',
      email: 'admin@institucion.edu.co',
      password: passOldAdmin,
      rol: Rol.ADMINISTRADOR,
      institucionId: institucion.id,
      activo: true,
    },
  });

  const usuarioDocente = await prisma.usuario.create({
    data: {
      nombre: 'María',
      apellido: 'González',
      email: 'docente@appmicole.com',
      password: passDocente,
      rol: Rol.DOCENTE,
      institucionId: institucion.id,
      activo: true,
    },
  });

  const usuarioDocente2 = await prisma.usuario.create({
    data: {
      nombre: 'Pedro',
      apellido: 'Vargas',
      email: 'docente2@appmicole.com',
      password: passDocente2,
      rol: Rol.DOCENTE,
      institucionId: institucion.id,
      activo: true,
    },
  });

  const usuarioPsico = await prisma.usuario.create({
    data: {
      nombre: 'Carlos',
      apellido: 'Rodríguez',
      email: 'psico@appmicole.com',
      password: passPsico,
      rol: Rol.PSICOORIENTADOR,
      institucionId: institucion.id,
      activo: true,
    },
  });

  const docentes = [usuarioDocente, usuarioDocente2];
  console.log(`✅ 5 usuarios creados`);

  // Crear grados
  const grados = [];
  const nombresGrados = [
    'Primero','Segundo','Tercero','Cuarto','Quinto',
    'Sexto','Séptimo','Octavo','Noveno','Décimo','Undécimo',
  ];
  for (let i = 1; i <= 11; i++) {
    const grado = await prisma.grado.create({
      data: {
        numero: i,
        nombreGrado: nombresGrados[i - 1],
        institucionId: institucion.id,
      },
    });
    grados.push(grado);
  }

  console.log(`✅ ${grados.length} grados creados`);

  // Crear cursos A y B para grados 6° a 11°
  // 12 cursos × 12-13 estudiantes = 150 estudiantes
  // Grados 6,7,8: 13 por curso (A y B) = 6 cursos × 13 = 78
  // Grados 9,10,11: 12 por curso (A y B) = 6 cursos × 12 = 72 → Total 150
  const cursos: { id: string; gradoNum: number; estudiantesPorCurso: number }[] = [];
  const distribucion: Record<number, number> = { 6:13, 7:13, 8:13, 9:12, 10:12, 11:12 };

  for (let i = 5; i < 11; i++) {
    const grado = grados[i];
    const cantidad = distribucion[grado.numero];
    for (const letra of ['A', 'B']) {
      const curso = await prisma.curso.create({
        data: { nombre: `${grado.numero}-${letra}`, gradoId: grado.id, institucionId: institucion.id },
      });
      cursos.push({ id: curso.id, gradoNum: grado.numero, estudiantesPorCurso: cantidad });
    }
  }

  console.log(`✅ 12 cursos creados para grados 6° a 11°`);

  // Crear año lectivo activo (2025) y uno histórico (2024)
  const anoLectivo2024 = await prisma.anioLectivo.create({
    data: {
      ano: 2024,
      fechaInicio: new Date('2024-01-15'),
      fechaFin: new Date('2024-11-30'),
      institucionId: institucion.id,
      activo: false,
    },
  });

  const anoLectivo = await prisma.anioLectivo.create({
    data: {
      ano: 2025,
      fechaInicio: new Date('2025-01-20'),
      fechaFin: new Date('2025-11-28'),
      institucionId: institucion.id,
      activo: true,
    },
  });

  console.log(`✅ Años lectivos 2024 y 2025 creados`);

  // Crear componentes de riesgo
  const componentesData = [
    { nombre: 'ACADEMICO',   descripcion: 'Variables relacionadas con el rendimiento académico' },
    { nombre: 'SOCIAL',      descripcion: 'Variables relacionadas con aspectos sociales' },
    { nombre: 'FAMILIAR',    descripcion: 'Variables relacionadas con la familia' },
    { nombre: 'CONVIVENCIA', descripcion: 'Variables de convivencia escolar' },
    { nombre: 'ECONOMICO',   descripcion: 'Variables económicas' },
  ];

  const componentes = [];
  for (const comp of componentesData) {
    const componente = await prisma.componenteRiesgo.create({
      data: { nombre: comp.nombre, descripcion: comp.descripcion, institucionId: institucion.id },
    });
    componentes.push(componente);
  }

  console.log(`✅ ${componentes.length} componentes de riesgo creados`);

  // Crear variables de riesgo
  const variablesData = [
    { nombre: 'Inasistencias',           descripcion: 'Número de inasistencias', peso: 0.8, compIdx: 0 },
    { nombre: 'Bajo Rendimiento',        descripcion: 'Calificaciones bajas',     peso: 0.9, compIdx: 0 },
    { nombre: 'Situación Económica',     descripcion: 'Problemas económicos',     peso: 0.7, compIdx: 4 },
    { nombre: 'Problemas Disciplinarios',descripcion: 'Reportes de comportamiento', peso: 0.7, compIdx: 3 },
    { nombre: 'Disfunción Familiar',     descripcion: 'Problemas en el hogar',   peso: 0.8, compIdx: 2 },
  ];

  const variables = [];
  for (const v of variablesData) {
    const variable = await prisma.variableRiesgo.create({
      data: {
        nombre: v.nombre, descripcion: v.descripcion, peso: v.peso,
        componenteId: componentes[v.compIdx].id,
        institucionId: institucion.id,
        activa: true,
      },
    });
    variables.push(variable);
  }

  console.log(`✅ ${variables.length} variables de riesgo creadas`);

  // Crear niveles de riesgo
  const nivelesData = [
    { nombre: NivelRiesgoEnum.BAJO,    puntajeMinimo: 0,  puntajeMaximo: 40,  color: '#00AA00' },
    { nombre: NivelRiesgoEnum.MEDIO,   puntajeMinimo: 40, puntajeMaximo: 60,  color: '#FFAA00' },
    { nombre: NivelRiesgoEnum.ALTO,    puntajeMinimo: 60, puntajeMaximo: 75,  color: '#FF6600' },
    { nombre: NivelRiesgoEnum.CRITICO, puntajeMinimo: 75, puntajeMaximo: 100, color: '#FF0000' },
  ];

  const niveles: Record<string, string> = {};
  for (const nivel of nivelesData) {
    const n = await prisma.nivelRiesgo.create({
      data: { nombre: nivel.nombre, puntajeMinimo: nivel.puntajeMinimo, puntajeMaximo: nivel.puntajeMaximo, color: nivel.color },
    });
    niveles[nivel.nombre] = n.id;
  }

  console.log(`✅ Niveles de riesgo creados`);

  // =========================================================
  // Crear 150 estudiantes distribuidos en los 12 cursos
  // =========================================================
  const nombresM = ['Andrés','Carlos','David','Felipe','Germán','Héctor','Ivan','Javier','Luis','Miguel','Nicolás','Oscar','Pablo'];
  const nombresF = ['Ana','Beatriz','Camila','Diana','Esperanza','Fanny','Gloria','Helena','Isabel','Julia','Karen','Laura','Mónica'];
  const apellidos = ['García','López','Martínez','Hernández','González','Rodríguez','Pérez','Sánchez','Ramírez','Torres','Vargas','Castro','Mora','Ruiz','Díaz'];

  const todosEstudiantes: string[] = [];
  let docCount = 0;

  for (const { id: cursoId, gradoNum, estudiantesPorCurso } of cursos) {
    for (let j = 0; j < estudiantesPorCurso; j++) {
      const esMasculino = (j % 2 === 0);
      const listaNombres = esMasculino ? nombresM : nombresF;
      const nombre   = listaNombres[j % listaNombres.length];
      const apellido = apellidos[(gradoNum + j) % apellidos.length];
      const sexo     = esMasculino ? Sexo.MASCULINO : Sexo.FEMENINO;
      const edadEst  = 11 + gradoNum;
      const mes      = String((j % 12) + 1).padStart(2, '0');
      const fechaNac = new Date(`${2026 - edadEst}-${mes}-15`);
      docCount++;
      const doc = `100${String(docCount).padStart(6, '0')}`;

      const est = await prisma.estudiante.create({
        data: {
          nombre, apellido,
          documento: doc,
          fechaNacimiento: fechaNac,
          sexo,
          cursoId,
          institucionId: institucion.id,
          activo: true,
        },
      });
      todosEstudiantes.push(est.id);

      await prisma.acudiente.create({
        data: {
          nombre: esMasculino ? `Padre de ${nombre}` : `Madre de ${nombre}`,
          apellido,
          telefono: `31${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
          parentesco: esMasculino ? 'Padre' : 'Madre',
          estudianteId: est.id,
        },
      });
    }
  }

  console.log(`✅ ${todosEstudiantes.length} estudiantes creados con acudientes`);

  // =========================================================
  // Crear alertas: ~40% de estudiantes con niveles variados
  // =========================================================
  const nivelesArr = [
    { id: niveles[NivelRiesgoEnum.BAJO],    nombre: 'BAJO' },
    { id: niveles[NivelRiesgoEnum.MEDIO],   nombre: 'MEDIO' },
    { id: niveles[NivelRiesgoEnum.ALTO],    nombre: 'ALTO' },
    { id: niveles[NivelRiesgoEnum.CRITICO], nombre: 'CRITICO' },
  ];

  // ~60 estudiantes con alerta (40% de 150)
  const alertaEstudiantes = todosEstudiantes.slice(0, 60);
  const alertaIds: string[] = [];

  for (let idx = 0; idx < alertaEstudiantes.length; idx++) {
    const nivel    = nivelesArr[idx % nivelesArr.length];
    const variable = variables[idx % variables.length];
    const alerta = await prisma.alerta.create({
      data: {
        descripcion: `Alerta por ${variable.nombre.toLowerCase()} — nivel ${nivel.nombre.toLowerCase()}`,
        activa: idx < 42, // 70% activas (42 de 60)
        estudianteId: alertaEstudiantes[idx],
        variableId: variable.id,
        nivelRiesgoId: nivel.id,
        anioLectivoId: anoLectivo.id,
      },
    });
    alertaIds.push(alerta.id);
  }

  console.log(`✅ ${alertaIds.length} alertas creadas`);

  // =========================================================
  // Crear 15 intervenciones con tipos y resultados variados
  // =========================================================
  const tiposInterv: TipoIntervencion[] = [
    TipoIntervencion.ACADEMICA,
    TipoIntervencion.PSICOLOGICA,
    TipoIntervencion.FAMILIAR,
    TipoIntervencion.SOCIAL,
    TipoIntervencion.ACADEMICA,
  ];
  const resultadosInterv: ResultadoIntervencion[] = [
    ResultadoIntervencion.COMPLETADA,
    ResultadoIntervencion.COMPLETADA,
    ResultadoIntervencion.EN_PROCESO,
    ResultadoIntervencion.PENDIENTE,
    ResultadoIntervencion.COMPLETADA,
  ];
  const registradores = [usuarioPsico, usuarioDocente, usuarioDocente2, usuarioPsico, usuarioDocente];

  // 15 intervenciones sobre los primeros 15 estudiantes con alerta
  for (let idx = 0; idx < 15; idx++) {
    const tipo      = tiposInterv[idx % tiposInterv.length];
    const resultado = resultadosInterv[idx % resultadosInterv.length];
    const registrador = registradores[idx % registradores.length];
    await prisma.intervencion.create({
      data: {
        descripcion: `Intervención ${tipo.toLowerCase().replace('_', ' ')} — seguimiento de riesgo escolar. Registro #${idx + 1}.`,
        tipo,
        resultado,
        observaciones: resultado === ResultadoIntervencion.COMPLETADA
          ? 'Seguimiento completado satisfactoriamente con el acudiente y el estudiante.'
          : resultado === ResultadoIntervencion.EN_PROCESO
          ? 'En seguimiento activo. Próxima cita agendada.'
          : null,
        estudianteId: alertaEstudiantes[idx],
        usuarioId: registrador.id,
        anioLectivoId: anoLectivo.id,
      },
    });
  }

  console.log(`✅ 15 intervenciones creadas`);
  console.log('\n🎉 Seeding completado con éxito!');
  console.log('\n📋 Credenciales de acceso:');
  console.log('   Admin:            juanf@appmicole.com      / Admin123!');
  console.log('   Admin alt:        admin@institucion.edu.co  / admin123');
  console.log('   Docente 1:        docente@appmicole.com    / Docente123!');
  console.log('   Docente 2:        docente2@appmicole.com   / Docente2023!');
  console.log('   Psicoorientador:  psico@appmicole.com      / Psico123!');
  console.log('\n📊 Datos generados:');
  console.log(`   Estudiantes: ${todosEstudiantes.length}`);
  console.log(`   Alertas:     ${alertaIds.length}`);
  console.log('   Intervenciones: 15');
}

main()
  .catch((e) => {
    console.error('❌ Error durante seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

