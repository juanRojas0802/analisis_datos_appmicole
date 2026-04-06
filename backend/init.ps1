# Script de inicialización rápida del backend
# Uso: .\init.ps1 (desde PowerShell)

Write-Host "🚀 Inicializando Backend - Sistema de Prevención de Deserción" -ForegroundColor Cyan
Write-Host "==============================================================" -ForegroundColor Cyan

# Verificar que estemos en el directorio correcto
if (-Not (Test-Path "package.json")) {
    Write-Host "❌ Error: Ejecutar desde el directorio /backend" -ForegroundColor Red
    exit 1
}

# Paso 1: Copiar .env
if (-Not (Test-Path ".env")) {
    Write-Host "📋 Creando archivo .env..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ .env creado. Edítalo con tus credenciales de PostgreSQL" -ForegroundColor Green
} else {
    Write-Host "✅ .env ya existe" -ForegroundColor Green
}

# Paso 2: Instalar dependencias
Write-Host "`n📦 Instalando dependencias..." -ForegroundColor Yellow
npm install
npx prisma generate
Write-Host "✅ Dependencias instaladas" -ForegroundColor Green

# Paso 3: Docker compose
Write-Host "`n🐳 Iniciando Docker Compose..." -ForegroundColor Yellow
try {
    docker-compose up -d
    Write-Host "✅ PostgreSQL corriendo en puerto 5432" -ForegroundColor Green
    Start-Sleep -Seconds 3
} catch {
    Write-Host "⚠️  Docker Compose no encontrado. Inicia PostgreSQL manualmente" -ForegroundColor Yellow
}

# Paso 4: Migrar base de datos
Write-Host "`n🗄️  Migrando base de datos..." -ForegroundColor Yellow
npx prisma migrate dev --name init
Write-Host "✅ Base de datos creada" -ForegroundColor Green

# Paso 5: Seed (opcional)
Write-Host "`n¿Deseas agregar datos de ejemplo? (s/n)" -ForegroundColor Yellow
$response = Read-Host
if ($response -eq 's' -or $response -eq 'S') {
    npx prisma db seed
    Write-Host "✅ Datos de ejemplo agregados" -ForegroundColor Green
}

# Paso 6: Resumen
Write-Host "`n==============================================================" -ForegroundColor Cyan
Write-Host "✅ Backend inicializado correctamente!" -ForegroundColor Green
Write-Host ""
Write-Host "Comandos útiles:" -ForegroundColor Cyan
Write-Host "  npm run start:dev    - Iniciar en modo desarrollo"
Write-Host "  npm run test         - Ejecutar tests"
Write-Host "  npm run lint         - Revisar código"
Write-Host "  npx prisma studio   - Ver base de datos"
Write-Host ""
Write-Host "Próximos pasos:" -ForegroundColor Cyan
Write-Host "  1. Edita .env si es necesario"
Write-Host "  2. Ejecuta: npm run start:dev"
Write-Host "  3. Backend estará en http://localhost:3000"
Write-Host ""
Write-Host "Documentación:" -ForegroundColor Cyan
Write-Host "  - README.md       - Guía completa"
Write-Host "  - QUICKSTART.md   - Inicio rápido"
Write-Host "  - API-EXAMPLES.rest - Ejemplos de API"
Write-Host ""
Write-Host "==============================================================" -ForegroundColor Cyan
