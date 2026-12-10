@echo off
cd /d "%~dp0"
where py >nul 2>&1
if not errorlevel 1 (
  start "Portafolio - servidor local" cmd /k py -m http.server 8765 --bind 127.0.0.1
  goto browser
)
where python >nul 2>&1
if not errorlevel 1 (
  start "Portafolio - servidor local" cmd /k python -m http.server 8765 --bind 127.0.0.1
  goto browser
)
echo No se encontro Python. Puedes abrir index.html para ver el sitio sin musica integrada.
echo Para escuchar la musica usa los enlaces de YouTube o publica el sitio en GitHub Pages.
start "" "%~dp0index.html"
pause
exit /b
:browser
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8765/"
