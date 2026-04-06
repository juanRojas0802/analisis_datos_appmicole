#!/bin/bash

# Script de inicialización rápida del backend
# Uso: ./init.sh

set -e

echo "🚀 Inicializando Backend - Sistema de Prevención de Deserción"
echo "=============================================================="

# Verificar que estemos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: Ejecutar desde el directorio /backend"
    exit 1
fi

# Paso 1: Copiar .env
if [ ! -f ".env" ]; then
    echo "📋 Creando archivo .env..."
    cp .env.example .env
    echo "✅ .env creado. Edítalo con tus credenciales de PostgreSQL"
else
    echo "✅ .env ya existe"
fi

# Paso 2: Instalar dependencias
echo ""
echo "📦 Instalando dependencias..."
npm install
npx prisma generate
echo "✅ Dependencias instaladas"

# Paso 3: Docker compose
echo ""
echo "🐳 Iniciando Docker Compose..."
if command -v docker-compose &> /dev/null; then
    docker-compose up -d
    echo "✅ PostgreSQL corriendo en puerto 5432"
    sleep 3
else
    echo "⚠️  Docker Compose no encontrado. Inicia PostgreSQL manualmente"
fi

# Paso 4: Migrar base de datos
echo ""
echo "🗄️  Migrando base de datos..."
npx prisma migrate dev --name init
echo "✅ Base de datos creada"

# Paso 5: Seed (opcional)
echo ""
read -p "¿Deseas agregar datos de ejemplo? (s/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    npx prisma db seed
    echo "✅ Datos de ejemplo agregados"
fi

# Paso 6: Resumen
echo ""
echo "=============================================================="
echo "✅ Backend inicializado correctamente!"
echo ""
echo "Comandos útiles:"
echo "  npm run start:dev    - Iniciar en modo desarrollo"
echo "  npm run test         - Ejecutar tests"
echo "  npm run lint         - Revisar código"
echo "  npx prisma studio   - Ver base de datos"
echo ""
echo "Próximos pasos:"
echo "  1. Edita .env si es necesario"
echo "  2. Ejecuta: npm run start:dev"
echo "  3. Backend estará en http://localhost:3000"
echo ""
echo "Documentación:"
echo "  - README.md       - Guía completa"
echo "  - QUICKSTART.md   - Inicio rápido"
echo "  - API-EXAMPLES.rest - Ejemplos de API"
echo ""
echo "=============================================================="
