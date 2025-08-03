# PostgreSQL Setup Script para Windows
Write-Host "🐘 Configuração PostgreSQL Local" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Para usar PostgreSQL localmente, você tem algumas opções:" -ForegroundColor Yellow
Write-Host ""

Write-Host "1. 📦 Docker (Recomendado):" -ForegroundColor Green
Write-Host "   docker run --name postgres-checkout \"
Write-Host "     -e POSTGRES_PASSWORD=senha123 \"
Write-Host "     -e POSTGRES_DB=checkout_mercadopago \"
Write-Host "     -p 5432:5432 \"
Write-Host "     -d postgres:15"
Write-Host ""

Write-Host "2. 🛠️ Instalação Local:" -ForegroundColor Green
Write-Host "   - Baixe de: https://www.postgresql.org/download/windows/"
Write-Host "   - Ou use chocolatey: choco install postgresql"
Write-Host ""

Write-Host "3. ☁️ Serviços em Nuvem (Mais fácil):" -ForegroundColor Green
Write-Host "   - Railway (Grátis): https://railway.app"
Write-Host "   - Supabase (Grátis): https://supabase.com"
Write-Host "   - Neon (Grátis): https://neon.tech"
Write-Host ""

Write-Host "📝 Após configurar, atualize o .env com:" -ForegroundColor Magenta
Write-Host 'DATABASE_URL="postgresql://username:password@localhost:5432/checkout_mercadopago"'
Write-Host ""

Write-Host "🚀 Em seguida execute:" -ForegroundColor Yellow
Write-Host "npm run db:deploy"
Write-Host "npm run db:seed"
Write-Host ""

# Verificar se Docker está disponível
if (Get-Command docker -ErrorAction SilentlyContinue) {
    Write-Host "✅ Docker encontrado!" -ForegroundColor Green
    Write-Host ""
    $docker = Read-Host "Deseja criar um container PostgreSQL com Docker agora? (s/n)"
    
    if ($docker -eq "s" -or $docker -eq "S") {
        Write-Host "🚀 Criando container PostgreSQL..." -ForegroundColor Cyan
        docker run --name postgres-checkout `
            -e POSTGRES_PASSWORD=senha123 `
            -e POSTGRES_DB=checkout_mercadopago `
            -p 5432:5432 `
            -d postgres:15
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Container criado com sucesso!" -ForegroundColor Green
            Write-Host ""
            Write-Host "📋 Dados de conexão:" -ForegroundColor Yellow
            Write-Host "Host: localhost"
            Write-Host "Port: 5432"
            Write-Host "Database: checkout_mercadopago"
            Write-Host "Username: postgres"
            Write-Host "Password: senha123"
            Write-Host ""
            Write-Host "🔧 Atualize seu .env com:" -ForegroundColor Magenta
            Write-Host 'DATABASE_URL="postgresql://postgres:senha123@localhost:5432/checkout_mercadopago"'
        } else {
            Write-Host "❌ Erro ao criar container. Verifique se o Docker está rodando." -ForegroundColor Red
        }
    }
} else {
    Write-Host "⚠️ Docker não encontrado. Considere usar um serviço em nuvem." -ForegroundColor Yellow
}
