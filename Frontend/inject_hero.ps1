$base = "c:\Users\juanf\Downloads\analisis_datos_appmicole(esta si)\Frontend\src"
$pages = @("alertas.html","asistencias.html","cuestionarios.html","estudiantes.html","instituciones.html","intervenciones.html","reportes.html","riesgo.html","usuarios.html")

$css = @"
    .hero-banner {
      background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 55%, #0d9488 100%);
      color: white;
      padding: 36px 32px;
      border-radius: 16px;
      margin-bottom: 24px;
      box-shadow: 0 8px 24px rgba(30,58,138,0.18);
    }
    .hero-banner h2 {
      font-size: 1.75rem;
      font-weight: 800;
      margin-bottom: 8px;
    }
    .hero-banner p {
      font-size: 1rem;
      opacity: 0.92;
      margin-bottom: 0;
    }
"@

$html = @"

    <!-- Hero Banner -->
    <div class="hero-banner">
      <h2>AppMicole</h2>
      <p>Plataforma integral para la prevenci&#xF3;n de deserci&#xF3;n escolar mediante an&#xE1;lisis predictivo y seguimiento personalizado.</p>
    </div>

"@

foreach ($p in $pages) {
    $path = "$base\$p"
    $c = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

    if ($c.Contains("hero-banner")) {
        Write-Host "Ya tiene banner: $p"
        continue
    }

    # Inject CSS before closing </style>
    $c = $c.Replace("  </style>", "$css  </style>")

    # Inject HTML before the alertContainer div
    $c = $c.Replace('    <div id="alertContainer" class="alert-container"></div>', "$html    <div id=""alertContainer"" class=""alert-container""></div>")

    [System.IO.File]::WriteAllText($path, $c, [System.Text.Encoding]::UTF8)
    Write-Host "Actualizado: $p"
}

Write-Host "Done"
