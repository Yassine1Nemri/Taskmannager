@echo off
echo ========================================
echo   Application de Gestion de Taches
echo ========================================
echo.

echo [1/3] Verification des prerequis...
echo.

REM Vérifier Java
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERREUR: Java n'est pas installe ou n'est pas dans le PATH
    echo Veuillez installer Java 21 et reessayer
    pause
    exit /b 1
)

REM Vérifier Maven
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERREUR: Maven n'est pas installe ou n'est pas dans le PATH
    echo Veuillez installer Maven et reessayer
    pause
    exit /b 1
)

REM Vérifier Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERREUR: Node.js n'est pas installe ou n'est pas dans le PATH
    echo Veuillez installer Node.js et reessayer
    pause
    exit /b 1
)

echo ✓ Java, Maven et Node.js sont installes
echo.

echo [2/3] Demarrage du backend Spring Boot...
echo.
echo Le backend va demarrer sur http://localhost:8081
echo Appuyez sur Ctrl+C pour arreter le backend
echo.

REM Démarrer le backend en arrière-plan
start "Backend Spring Boot" cmd /k "mvn spring-boot:run"

echo [3/3] Demarrage du frontend React...
echo.
echo Le frontend va demarrer sur http://localhost:3000
echo.

REM Attendre un peu que le backend démarre
timeout /t 10 /nobreak >nul

REM Démarrer le frontend
cd frontend
npm install
npm start

echo.
echo ========================================
echo   Application demarree avec succes !
echo ========================================
echo.
echo Backend:  http://localhost:8081
echo Frontend: http://localhost:3000
echo.
echo Appuyez sur une touche pour fermer...
pause >nul 