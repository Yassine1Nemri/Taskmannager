#!/bin/bash

echo "========================================"
echo "  Application de Gestion de Tâches"
echo "========================================"
echo

echo "[1/3] Vérification des prérequis..."
echo

# Vérifier Java
if ! command -v java &> /dev/null; then
    echo "ERREUR: Java n'est pas installé ou n'est pas dans le PATH"
    echo "Veuillez installer Java 21 et réessayer"
    exit 1
fi

# Vérifier Maven
if ! command -v mvn &> /dev/null; then
    echo "ERREUR: Maven n'est pas installé ou n'est pas dans le PATH"
    echo "Veuillez installer Maven et réessayer"
    exit 1
fi

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "ERREUR: Node.js n'est pas installé ou n'est pas dans le PATH"
    echo "Veuillez installer Node.js et réessayer"
    exit 1
fi

echo "✓ Java, Maven et Node.js sont installés"
echo

echo "[2/3] Démarrage du backend Spring Boot..."
echo
echo "Le backend va démarrer sur http://localhost:8081"
echo "Appuyez sur Ctrl+C pour arrêter le backend"
echo

# Démarrer le backend en arrière-plan
mvn spring-boot:run &
BACKEND_PID=$!

echo "[3/3] Démarrage du frontend React..."
echo
echo "Le frontend va démarrer sur http://localhost:3000"
echo

# Attendre un peu que le backend démarre
sleep 10

# Démarrer le frontend
cd frontend
npm install
npm start &
FRONTEND_PID=$!

echo
echo "========================================"
echo "  Application démarrée avec succès !"
echo "========================================"
echo
echo "Backend:  http://localhost:8081"
echo "Frontend: http://localhost:3000"
echo
echo "Appuyez sur Ctrl+C pour arrêter l'application"
echo

# Fonction pour nettoyer les processus
cleanup() {
    echo
    echo "Arrêt de l'application..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Capturer Ctrl+C
trap cleanup SIGINT

# Attendre indéfiniment
wait 