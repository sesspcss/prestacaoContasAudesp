#!/bin/bash
# AUDESP v1.9 - Quick Start Guide

echo "🚀 AUDESP v1.9 - Sistema de Prestação de Contas"
echo "=================================================="
echo ""

# Limpar node_modules se houver problemas de permissão
echo "📦 Verificando dependências..."
if [ -d "node_modules" ]; then
    echo "   ⚠️  node_modules encontrado. Removendo..."
    rm -rf node_modules
    rm -f package-lock.json
fi

# Instalar dependências
echo "📥 Instalando dependências..."
npm install

# Verificar se build foi bem-sucedido
if [ $? -eq 0 ]; then
    echo "✅ Dependências instaladas com sucesso!"
    echo ""
    echo "🎯 Próximos passos:"
    echo ""
    echo "   1. Desenvolvimento local:"
    echo "      npm run dev"
    echo ""
    echo "   2. Build para produção:"
    echo "      npm run build"
    echo ""
    echo "   3. Preview da build:"
    echo "      npm run preview"
    echo ""
else
    echo "❌ Erro na instalação. Tente:"
    echo "   npm install --legacy-peer-deps"
fi
