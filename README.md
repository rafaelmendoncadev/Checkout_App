# 🛒 Checkout MercadoPago

Sistema de checkout completo com integração ao MercadoPago, construído com Next.js, TypeScript e PostgreSQL.

## 🚀 Funcionalidades

- ✅ **Sistema de Produtos** com categorias
- ✅ **Carrinho de Compras** dinâmico
- ✅ **Sistema de Cupons** de desconto
- ✅ **Integração MercadoPago** para pagamentos
- ✅ **Painel Administrativo** completo
- ✅ **Autenticação** com NextAuth
- ✅ **Dashboard** com estatísticas
- ✅ **Gestão de Pedidos**

## 🛠️ Tecnologias

- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes, Prisma ORM
- **Database:** PostgreSQL
- **Auth:** NextAuth.js
- **Payment:** MercadoPago SDK
- **UI:** Radix UI, Shadcn/ui, Lucide Icons

## 📋 Pré-requisitos

- Node.js 18+ 
- PostgreSQL (local ou cloud)
- Conta MercadoPago (para pagamentos)

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone <seu-repositorio>
cd checkout-mercadopago/app
```

### 2. Instale as dependências
```bash
npm install --legacy-peer-deps
```

### 3. Configure as variáveis de ambiente
```bash
cp .env.example .env
```

Edite o `.env` com suas configurações:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/checkout_mercadopago"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="sua-chave-secreta-aqui"
```

### 4. Configure o banco de dados
```bash
# Gerar cliente Prisma
npm run postinstall

# Aplicar schema
npm run db:deploy

# Popular com dados iniciais
npm run db:seed
```

### 5. Execute a aplicação
```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

## 🔐 Acesso Administrativo

**URL:** [http://localhost:3000/auth/signin](http://localhost:3000/auth/signin)

**Credenciais de teste:**
- **Email:** admin@teste.com
- **Senha:** admin123

## 📁 Estrutura do Projeto

```
app/
├── app/                    # App Router (Next.js 13+)
│   ├── admin/             # Painel administrativo
│   ├── api/               # API Routes
│   ├── auth/              # Páginas de autenticação
│   ├── carrinho/          # Página do carrinho
│   ├── checkout/          # Página de checkout
│   └── pedido/            # Páginas de pedidos
├── components/            # Componentes React
│   ├── ui/               # Componentes de UI (Shadcn)
│   └── ...
├── lib/                  # Utilitários e configurações
├── prisma/               # Schema e migrações do banco
└── scripts/              # Scripts utilitários
```

## 🗄️ Banco de Dados

### Modelos Principais:
- **User** - Usuários do sistema
- **Category** - Categorias de produtos
- **Product** - Produtos
- **Order** - Pedidos
- **OrderItem** - Itens do pedido
- **Coupon** - Cupons de desconto
- **MercadoPagoConfig** - Configurações de pagamento

### Scripts Úteis:
```bash
npm run db:studio         # Abrir Prisma Studio
npm run db:reset          # Resetar banco
npm run db:migrate        # Criar migração
```

## 🌐 Deploy

### Railway (Recomendado)
1. Conecte seu repositório no [Railway](https://railway.app)
2. Adicione PostgreSQL ao projeto
3. Configure as variáveis de ambiente
4. Deploy automático!

### Outras Opções
- Vercel + Supabase
- Netlify + PlanetScale
- AWS + RDS

Veja: [DEPLOY-RAILWAY.md](./DEPLOY-RAILWAY.md)

## 🔧 Configuração PostgreSQL

Várias opções disponíveis:

1. **Railway** (Recomendado) - Grátis e fácil
2. **Supabase** - Interface visual
3. **Docker** - Desenvolvimento local
4. **Instalação Local** - Controle total

Veja: [SETUP-POSTGRESQL.md](./SETUP-POSTGRESQL.md)

## 🛍️ Uso da Aplicação

### Cliente (Loja)
1. **Navegar produtos** por categoria
2. **Adicionar ao carrinho** 
3. **Aplicar cupons** de desconto
4. **Finalizar pedido** via MercadoPago
5. **Acompanhar status** do pedido

### Admin (Painel)
1. **Dashboard** com métricas
2. **Gestão de produtos** e categorias
3. **Gestão de cupons**
4. **Acompanhamento de pedidos**
5. **Configurações** MercadoPago

## 📊 Scripts Disponíveis

```bash
npm run dev            # Desenvolvimento
npm run build          # Build produção
npm run start          # Executar produção
npm run lint           # Verificar código

npm run postinstall    # Gerar Prisma Client
npm run db:deploy      # Aplicar schema
npm run db:seed        # Popular dados
npm run db:studio      # Interface visual do banco
npm run db:reset       # Resetar banco

npm run setup:postgres # Configurar PostgreSQL
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Suporte

- **Issues:** Abra uma issue no GitHub
- **Email:** seu-email@exemplo.com
- **Discord:** Seu servidor Discord

---

⭐ **Se este projeto te ajudou, deixe uma estrela!**
