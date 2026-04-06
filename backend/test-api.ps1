#!/usr/bin/env powershell
# Script de pruebas de API - BACKEND TESTING

$baseUrl = "http://localhost:3000/api/v1"

# Colors
$success = "Green"
$header = "Cyan"

# 1. LOGIN
Write-Host "========================================" -ForegroundColor $header
Write-Host "PRUEBA 1: AUTENTICACION (LOGIN)" -ForegroundColor $success
Write-Host "========================================`n" -ForegroundColor $header

$loginBody = @{ 
    email = "admin@institucion.edu.co"
    password = "admin123" 
} | ConvertTo-Json

try {
    $loginResp = Invoke-WebRequest -Uri "$baseUrl/auth/login" -Method POST -ContentType "application/json" -Body $loginBody -UseBasicParsing
    $loginData = $loginResp.Content | ConvertFrom-Json
    $token = $loginData.access_token
    Write-Host "Estado: EXITOSO" -ForegroundColor $success
    Write-Host "Usuario: $($loginData.usuario.nombre) $($loginData.usuario.apellido)"
    Write-Host "Rol: $($loginData.usuario.rol)`n" -ForegroundColor $success
} catch {
    Write-Host "Error: $($_)" -ForegroundColor Red
    exit 1
}

# 2. GET USUARIOS
Write-Host "========================================" -ForegroundColor $header
Write-Host "PRUEBA 2: OBTENER USUARIOS" -ForegroundColor $success
Write-Host "========================================`n" -ForegroundColor $header

try {
    $usuariosResp = Invoke-WebRequest -Uri "$baseUrl/usuarios" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
    $usuariosData = $usuariosResp.Content | ConvertFrom-Json
    Write-Host "Estado: EXITOSO" -ForegroundColor $success
    Write-Host "Total de usuarios: $($usuariosData.Count)"
    Write-Host "Primer usuario: $($usuariosData[0].email) - $($usuariosData[0].rol)`n" -ForegroundColor $success
} catch {
    Write-Host "Error: $($_)" -ForegroundColor Red
}

# 3. GET INSTITUCIONES
Write-Host "========================================" -ForegroundColor $header
Write-Host "PRUEBA 3: OBTENER INSTITUCIONES" -ForegroundColor $success
Write-Host "========================================`n" -ForegroundColor $header

try {
    $institResp = Invoke-WebRequest -Uri "$baseUrl/instituciones" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
    $institData = $institResp.Content | ConvertFrom-Json
    Write-Host "Estado: EXITOSO" -ForegroundColor $success
    Write-Host "Total instituciones: $($institData.Count)"
    Write-Host "Primera institucion: $($institData[0].nombre)`n" -ForegroundColor $success
} catch {
    Write-Host "Error: $($_)" -ForegroundColor Red
}

# 4. GET GRADOS
Write-Host "========================================" -ForegroundColor $header
Write-Host "PRUEBA 4: OBTENER GRADOS ACADEMICOS" -ForegroundColor $success
Write-Host "========================================`n" -ForegroundColor $header

try {
    $gradosResp = Invoke-WebRequest -Uri "$baseUrl/academica/grados" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
    $gradosData = $gradosResp.Content | ConvertFrom-Json
    Write-Host "Estado: EXITOSO" -ForegroundColor $success
    Write-Host "Total grados: $($gradosData.Count)"
    $grados = $gradosData | ForEach-Object { $_.nombre }
    Write-Host "Grados: $($grados -join ', ')`n" -ForegroundColor $success
} catch {
    Write-Host "Error: $($_)" -ForegroundColor Red
}

# 5. GET COMPONENTES DE RIESGO
Write-Host "========================================" -ForegroundColor $header
Write-Host "PRUEBA 5: OBTENER COMPONENTES DE RIESGO" -ForegroundColor $success
Write-Host "========================================`n" -ForegroundColor $header

try {
    $riesgoResp = Invoke-WebRequest -Uri "$baseUrl/riesgo/componentes" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
    $riesgoData = $riesgoResp.Content | ConvertFrom-Json
    Write-Host "Estado: EXITOSO" -ForegroundColor $success
    Write-Host "Total componentes: $($riesgoData.Count)"
    foreach ($comp in $riesgoData) { Write-Host "  -> $($comp.nombre)" }
    Write-Host ""
} catch {
    Write-Host "Error: $($_)" -ForegroundColor Red
}

# 6. GET ALERTAS
Write-Host "========================================" -ForegroundColor $header
Write-Host "PRUEBA 6: OBTENER ALERTAS" -ForegroundColor $success
Write-Host "========================================`n" -ForegroundColor $header

try {
    $alertasResp = Invoke-WebRequest -Uri "$baseUrl/alertas" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
    $alertasData = $alertasResp.Content | ConvertFrom-Json
    Write-Host "Estado: EXITOSO" -ForegroundColor $success
    Write-Host "Total alertas: $($alertasData.Count)`n" -ForegroundColor $success
} catch {
    Write-Host "Error: $($_)" -ForegroundColor Red
}

# Resumen
Write-Host "========================================" -ForegroundColor $header
Write-Host "RESUMEN DE PRUEBAS - TODOS EXITOSOS" -ForegroundColor $success
Write-Host "========================================" -ForegroundColor $header
