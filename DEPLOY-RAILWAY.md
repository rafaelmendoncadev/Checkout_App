# 🚂 Deploy na Railway

## Pré-requisitos
- Conta na [Railway](https://railway.app)
- Repositório Git (GitHub, GitLab, etc.)

## 📋 Passo a Passo

### 1. **Prepare o repositório:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <seu-repositorio>
git push -u origin main
```

### 2. **Configure na Railway:**

1. Acesse [railway.app](https://railway.app)
2. Faça login com GitHub
3. Clique em **"New Project"**
4. Selecione **"Deploy from GitHub repo"**
5. Escolha seu repositório

### 3. **Adicione PostgreSQL:**

1. No dashboard do projeto, clique em **"+ New"**
2. Selecione **"Database"** → **"Add PostgreSQL"**
3. A Railway criará automaticamente a variável `DATABASE_URL`

### 4. **Configure as variáveis de ambiente:**

No painel da Railway, adicione estas variáveis:

```env
DATABASE_URL=<gerado-automaticamente-pelo-postgres>
NEXTAUTH_URL=https://seu-app.up.railway.app
NEXTAUTH_SECRET=<gere-uma-chave-secreta-aleatoria>
NODE_ENV=production
```

### 5. **Deploy automático:**
- A Railway fará o deploy automaticamente
- Monitor os logs para acompanhar o progresso

## 🔧 Variáveis de Ambiente Necessárias

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | URL do PostgreSQL | `postgresql://user:pass@host:5432/db` |
| `NEXTAUTH_URL` | URL da aplicação | `https://seu-app.up.railway.app` |
| `NEXTAUTH_SECRET` | Chave secreta para JWT | `openssl rand -base64 32` |
| `NODE_ENV` | Ambiente | `production` |

## 🌱 Seed do Banco

O seed será executado automaticamente no primeiro deploy para criar:
- Usuário administrador
- Categorias e produtos de exemplo
- Cupons de desconto
- Configuração inicial

## 📱 Acesso

Após o deploy:
- **Aplicação:** `https://seu-app.up.railway.app`
- **Login Admin:** `https://seu-app.up.railway.app/auth/signin`
  - Email: `admin@teste.com`
  - Senha: `admin123`

## 🔍 Monitoramento

- **Logs:** No dashboard da Railway
- **Métricas:** Railway fornece métricas automáticas
- **Database:** Use Railway's built-in database viewer

## 🆘 Troubleshooting

### Erro de conexão com banco:
```bash
railway run npx prisma db push
```

### Resetar banco:
```bash
railway run npx prisma db push --force-reset
railway run npx prisma db seed
```

### Ver logs:
```bash
railway logs
```
