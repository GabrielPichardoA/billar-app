#!/bin/bash

# Billar Stream App - Script de Inicio Rápido

echo "🎱 Billar Stream App - React Native"
echo "===================================="
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "Descárgalo en: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js $(node --version) detectado"
echo ""

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo "✅ Dependencias instaladas"
else
    echo "✅ Dependencias ya instaladas"
fi

echo ""
echo "🚀 Iniciando servidor Expo..."
echo ""
echo "Opciones:"
echo "  - Escanea el QR con Expo Go para probar en tu dispositivo"
echo "  - Presiona 'w' para abrir en web"
echo "  - Presiona 'a' para abrir en Android"
echo "  - Presiona 'i' para abrir en iOS"
echo ""

npm start
