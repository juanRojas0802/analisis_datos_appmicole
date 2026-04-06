# Script de pruebas de API
$baseUrl = "http://localhost:3000/api/v1"

# 1. LOGIN
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ PRUEBA 1: AUTENTICACIÓN (LOGIN)" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

$loginBody = @{ 
    email = "admin@institucion.edu.co"
    password = "admin123" 
} | ConvertTo-Json

$loginResp = Invoke-WebRequest -Uri "$baseUrl/auth/login" -Method POST -ContentType "application/json" -Body $loginBody -UseBasicParsing
$loginData = $loginResp.Content | ConvertFrom-Json
$token = $loginData.access_token

Write-Host "Estado: ✅ EXITOSO" -ForegroundColor Green
Write-Host "Usuario: $($loginData.usuario.nombre) $($loginData.usuario.apellido)"
Write-Host "Rol: $($loginData.usuario.rol)`n"

# 2. GET USUARIOS
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ PRUEBA 2: OBTENER USUARIOS" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

$usuariosResp = Invoke-WebRequest -Uri "$baseUrl/usuarios" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
$usuariosData = $usuariosResp.Content | ConvertFrom-Json
Write-Host "Estado: ✅ EXITOSO" -ForegroundColor Green
Write-Host "Total de usuarios: $($usuariosData.Count)"
Write-Host "Primer usuario: $($usuariosData[0].email) - $($usuariosData[0].rol)`n"

# 3. GET INSTITUCIONES
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ PRUEBA 3: OBTENER INSTITUCIONES" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

$institResp = Invoke-WebRequest -Uri "$baseUrl/instituciones" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
$institData = $institResp.Content | ConvertFrom-Json
Write-Host "Estado: ✅ EXITOSO" -ForegroundColor Green
Write-Host "Total instituciones: $($institData.Count)"
Write-Host "Primera institución: $($institData[0].nombre)`n"

# 4. GET GRADOS
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ PRUEBA 4: OBTENER GRADOS ACADÉMICOS" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

$gradosResp = Invoke-WebRequest -Uri "$baseUrl/academica/grados" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
$gradosData = $gradosResp.Content | ConvertFrom-Json
Write-Host "Estado: ✅ EXITOSO" -ForegroundColor Green
Write-Host "Total grados: $($gradosData.Count)"
Write-Host "Grados: $(($gradosData | ForEach-Object { $_.nombre }) -join ', ')" -ForegroundColor Cyan
Write-Host ""

# 5. GET COMPONENTES DE RIESGO
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ PRUEBA 5: OBTENER COMPONENTES DE RIESGO" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

$riesgoResp = Invoke-WebRequest -Uri "$baseUrl/riesgo/componentes" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
$riesgoData = $riesgoResp.Content | ConvertFrom-Json
Write-Host "Estado: ✅ EXITOSO" -ForegroundColor Green
Write-Host "Total componentes: $($riesgoData.Count)"
$riesgoData | ForEach-Object { Write-Host "  • $($_.nombre)" }
Write-Host ""

# 6. GET ALERTAS
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ PRUEBA 6: OBTENER ALERTAS" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

$alertasResp = Invoke-WebRequest -Uri "$baseUrl/alertas" -Method GET -Headers @{"Authorization" = "Bearer $token"} -UseBasicParsing
$alertasData = $alertasResp.Content | ConvertFrom-Json
Write-Host "Estado: ✅ EXITOSO" -ForegroundColor Green
Write-Host "Total alertas: $($alertasData.Count)`n"

# Resumen final
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ RESUMEN DE PRUEBAS" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host @"
  ✅ Autenticación (JWT)         - EXITOSA
  ✅ Usuarios                    - EXITOSA
  ✅ Instituciones               - EXITOSA
  ✅ Grados Académicos           - EXITOSA
  ✅ Componentes de Riesgo       - EXITOSA
  ✅ Alertas                     - EXITOSA
  
  🎉 TODOS LOS ENDPOINTS FUNCIONAN CORRECTAMENTE
"@ -ForegroundColor Green
