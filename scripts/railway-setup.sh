#!/bin/bash

echo "🚀 Iniciando deploy na Railway..."

# Gerar cliente Prisma
echo "📦 Gerando cliente Prisma..."
npx prisma generate

# Aplicar migrações
echo "🗄️ Aplicando migrações..."
npx prisma db push

# Executar seed (opcional, apenas se necessário)
if [ "$RAILWAY_ENVIRONMENT" = "production" ]; then
    echo "🌱 Executando seed..."
    npx prisma db seed
fi

echo "✅ Setup concluído!"
