@echo off
rem Borra los archivos que sobran tras pasar a la nueva arquitectura de idiomas:
rem   - GUIA_DE_USO.md  -> ahora es guia.es.md
rem   - USER_GUIDE.md   -> ahora es guia.en.md
rem Solo borra cada uno si su sustituto ya existe. Ejecutalo desde la carpeta de la web (donde esta package.json).
rem Cuando termine, este .bat tambien se puede borrar.
setlocal
cd /d "%~dp0"
set "CARPETA=public\rk-61\guia de uso"

echo.
echo Se van a borrar (si existen sus sustitutos):
echo   %CARPETA%\GUIA_DE_USO.md
echo   %CARPETA%\USER_GUIDE.md
echo.
choice /m "Continuar"
if errorlevel 2 goto fin

call :borrar "GUIA_DE_USO.md" "guia.es.md"
call :borrar "USER_GUIDE.md" "guia.en.md"
goto fin

:borrar
if not exist "%CARPETA%\%~1" (
  echo [--] %~1: ya no esta
  exit /b
)
if not exist "%CARPETA%\%~2" (
  echo [!!] %~1: NO se borra, falta %~2
  exit /b
)
del "%CARPETA%\%~1" && echo [OK] %~1 borrado
exit /b

:fin
echo.
pause
