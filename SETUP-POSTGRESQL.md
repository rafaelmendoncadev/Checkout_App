# 🐘 Configuração PostgreSQL

## Escolha uma das opções abaixo:

### 🌟 **OPÇÃO 1: Railway (Recomendado - Mais Fácil)**

1. Acesse [railway.app](https://railway.app)
2. Crie uma conta (gratuito)
3. Clique em "New Project" → "Provision PostgreSQL"
4. Copie a `DATABASE_URL` fornecida
5. Cole no seu arquivo `.env`

**Vantagens:**
- ✅ Gratuito
- ✅ Configuração automática
- ✅ Backup automático
- ✅ Funciona local e produção

---

### 🐳 **OPÇÃO 2: Docker (Local)**

1. Instale o Docker Desktop
2. Execute no terminal:
```bash
docker run --name postgres-checkout \
  -e POSTGRES_PASSWORD=senha123 \
  -e POSTGRES_DB=checkout_mercadopago \
  -p 5432:5432 \
  -d postgres:15
```

3. Adicione no `.env`:
```env
DATABASE_URL="postgresql://postgres:senha123@localhost:5432/checkout_mercadopago"
```

**Vantagens:**
- ✅ Controle total
- ✅ Desenvolvimento offline
- ✅ Performance local

---

### 🌐 **OPÇÃO 3: Supabase (Grátis)**

1. Acesse [supabase.com](https://supabase.com)
2. Crie um projeto gratuito
3. Vá em Settings → Database
4. Copie a Connection String
5. Cole no seu `.env`

**Vantagens:**
- ✅ Interface visual
- ✅ API automática
- ✅ Storage incluído

---

### 💻 **OPÇÃO 4: Instalação Local**

1. Baixe em: https://www.postgresql.org/download/
2. Instale com configurações padrão
3. Crie um banco: `checkout_mercadopago`
4. Configure no `.env`:

```env
DATABASE_URL="postgresql://postgres:suasenha@localhost:5432/checkout_mercadopago"
```

---

## 📝 **Após escolher uma opção:**

1. **Atualize o .env** com sua DATABASE_URL
2. **Gere o cliente Prisma:**
   ```bash
   npm run postinstall
   ```
3. **Configure o banco:**
   ```bash
   npm run db:deploy
   ```
4. **Popule com dados:**
   ```bash
   npm run db:seed
   ```

## 🚀 **Para desenvolvimento rápido:**

Recomendo a **OPÇÃO 1 (Railway)** - é a mais simples e funciona perfeitamente!

## ❓ **Precisa de ajuda?**

Se tiver dúvidas, me informe qual opção escolheu e posso te ajudar com a configuração específica.
