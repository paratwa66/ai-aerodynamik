@echo off
setlocal
title AI Aerodynamik - Windows-Programm bauen
cd /d "%~dp0"
echo.
echo  AI Aerodynamik: Das Windows-Programm wird gebaut.
echo  Beim ersten Mal werden rund 200 MB geladen. Bitte warten.
echo.
if not exist "desktop\packen.mjs" goto entpacken
set "NV=node-v26.15.1-win-x64"
set "NP=%~dp0node-lokal\%NV%"
if exist "%NP%\node.exe" goto bauen
echo  Schritt 1 von 3: Hilfsprogramm Node.js laden, nur in diesen Ordner
if not exist node-lokal mkdir node-lokal
curl.exe -fL -o "node-lokal\node.zip" "https://nodejs.org/dist/v26.15.1/%NV%.zip" || goto fehler
certutil -hashfile "node-lokal\node.zip" SHA256 | findstr /i "d2547f11d5f9b9d227c73ae32ce7c47ea9acfdf1fe77421268909c5e0c37de1e" >nul || goto fehler
tar.exe -xf "node-lokal\node.zip" -C node-lokal || goto fehler
del "node-lokal\node.zip"
:bauen
set "PATH=%NP%;%PATH%"
echo  Schritt 2 von 3: Bauwerkzeug laden
call "%NP%\npm.cmd" ci --no-audit --no-fund || goto fehler
echo  Schritt 3 von 3: Programm bauen
"%NP%\node.exe" desktop\packen.mjs || goto fehler
echo.
echo  FERTIG. Der Ordner mit dem Programm geht jetzt auf.
echo  Dort "AI Aerodynamik.exe" doppelklicken.
explorer "%~dp0dist\AI Aerodynamik-win32-x64"
pause
exit /b 0
:entpacken
echo  Bitte die ZIP-Datei erst entpacken und dann diese Datei im entpackten Ordner starten.
pause
exit /b 1
:fehler
echo.
echo  Das hat nicht geklappt. Bitte ein Foto von diesem Fenster machen und schicken.
pause
exit /b 1
