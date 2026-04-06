/**
 * Script: seed-monsenor.ts
 * Carga 100 estudiantes en la institución "Monseñor Alberto".
 * Ejecución: npx ts-node -P tsconfig.json prisma/seed-monsenor.ts
 */

import { PrismaClient, Sexo } from '@prisma/client';

const prisma = new PrismaClient();

// ── Datos de relleno ─────────────────────────────────────────────────────────

const nombres = {
  MASCULINO: [
    'Sebastián', 'Mateo', 'Samuel', 'Santiago', 'Andrés',
    'Felipe', 'Nicolás', 'David', 'Alejandro', 'Julián',
    'Miguel', 'Daniel', 'Camilo', 'Esteban', 'Iván',
    'Tomás', 'Pablo', 'Ricardo', 'Fernando', 'Diego',
  ],
  FEMENINO: [
    'Valentina', 'Sofía', 'Isabella', 'Mariana', 'Gabriela',
    'Manuela', 'Daniela', 'Alejandra', 'Laura', 'Andrea',
    'Natalia', 'Camila', 'Paula', 'Diana', 'Sara',
    'Lina', 'Carolina', 'María José', 'Ana María', 'Juliana',
  ],
};

const apellidos = [
  'García', 'Martínez', 'López', 'González', 'Hernández',
  'Rodríguez', 'Pérez', 'Sánchez', 'Ramírez', 'Torres',
  'Vargas', 'Moreno', 'Jiménez', 'Ruiz', 'Díaz',
  'Gómez', 'Reyes', 'Muñoz', 'Álvarez', 'Romero',
  'Castro', 'Ortiz', 'Mendoza', 'Ríos', 'Salazar',
  'Herrera', 'Medina', 'Suárez', 'Guerrero', 'Morales',
];

// Genera un número de documento único de 10 dígitos (CC colombiana)
function genDoc(base: number): string {
  return String(1000000000 + base).padStart(10, '0');
}

// Fecha de nacimiento aleatoria entre 2005 y 2012
function genFechaNacimiento(): Date {
  const year = 2005 + Math.floor(Math.random() * 8);   // 2005-2012
  const month = Math.floor(Math.random() * 12);
  const day   = 1 + Math.floor(Math.random() * 28);
  return new Date(year, month, day);
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  // 1. Encontrar institución "Monseñor Alberto"
  const institucion = await prisma.institucion.findFirst({
    where: { nombre: { contains: 'Alberto', mode: 'insensitive' } },
    include: { cursos: { include: { grado: true } } },
  });

  if (!institucion) {
    throw new Error(
      'No se encontró ninguna institución con "Alberto" en el nombre. ' +
      'Verifica que existe en la base de datos.',
    );
  }
  console.log(`\nInstitucion encontrada: ${institucion.nombre} (${institucion.id})`);

  let cursos = institucion.cursos;

  // Si no hay cursos, crear grados 6°-11° y sus cursos A y B
  if (cursos.length === 0) {
    console.log('Sin cursos — creando grados 6°-11° y cursos A/B...');

    const gradoNombres = ['Sexto', 'Séptimo', 'Octavo', 'Noveno', 'Décimo', 'Undécimo'];

    for (let i = 0; i < 6; i++) {
      const numero = 6 + i;
      const nombre = gradoNombres[i];

      // Upsert del grado (puede ya existir)
      const grado = await prisma.grado.upsert({
        where: { numero_institucionId: { numero, institucionId: institucion.id } },
        update: {},
        create: { numero, nombreGrado: nombre, institucionId: institucion.id },
      });

      for (const letra of ['A', 'B']) {
        const cursoNombre = `${numero}-${letra}`;
        const curso = await prisma.curso.upsert({
          where: { nombre_gradoId: { nombre: cursoNombre, gradoId: grado.id } },
          update: {},
          create: { nombre: cursoNombre, gradoId: grado.id, institucionId: institucion.id },
          include: { grado: true },
        });
        cursos.push(curso as any);
      }
    }
    console.log(`Cursos creados: ${cursos.map(c => c.nombre).join(', ')}`);
  } else {
    console.log(`Cursos disponibles: ${cursos.map(c => c.nombre).join(', ')}`);
  }

  // 2. Crear 100 estudiantes distribuidos en round-robin entre los cursos
  let creados = 0;
  let omitidos = 0;

  for (let i = 0; i < 100; i++) {
    const sexo: Sexo  = Math.random() < 0.5 ? Sexo.MASCULINO : Sexo.FEMENINO;
    const nombre      = pick(nombres[sexo]);
    const apellido1   = pick(apellidos);
    const apellido2   = pick(apellidos);
    const apellido    = `${apellido1} ${apellido2}`;
    // Documento: empieza en 1_000_005_000 + i para evitar colisiones con seeds previos
    const documento   = genDoc(5000 + i);
    const curso       = cursos[i % cursos.length];

    try {
      await prisma.estudiante.create({
        data: {
          nombre,
          apellido,
          documento,
          fechaNacimiento: genFechaNacimiento(),
          sexo,
          activo: true,
          institucionId: institucion.id,
          cursoId: curso.id,
        },
      });
      creados++;
      process.stdout.write(`\r  Creados: ${creados} / 100`);
    } catch (err: any) {
      // Si ya existe el documento se omite y se continúa
      if (err.code === 'P2002') {
        omitidos++;
      } else {
        throw err;
      }
    }
  }

  console.log(`\n\nResultado:`);
  console.log(`  ✅ Estudiantes creados : ${creados}`);
  if (omitidos > 0) {
    console.log(`  ⚠️  Omitidos (duplicados): ${omitidos}`);
  }
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
