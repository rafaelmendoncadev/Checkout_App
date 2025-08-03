
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Limpar dados existentes
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.coupon.deleteMany()
  await prisma.mercadoPagoConfig.deleteMany()
  await prisma.user.deleteMany()

  // Criar usuário administrador de teste
  const hashedPassword = await bcrypt.hash('johndoe123', 12)
  const adminUser = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'john@doe.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })
  console.log('✅ Usuário administrador criado')

  // Criar categorias
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Mensagens',
        description: 'Recargas para aplicativos de mensagem como WhatsApp, Telegram',
        image: 'https://static.vecteezy.com/system/resources/previews/014/414/681/original/whatsapp-square-logo-on-transparent-background-free-vector.jpg',
        active: true,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Jogos',
        description: 'Créditos para jogos mobile e online',
        image: 'https://creazilla-store.fra1.digitaloceanspaces.com/icons/3204522/game-controller-icon-md.png',
        active: true,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Streaming',
        description: 'Assinaturas para plataformas de vídeo e filmes',
        image: 'https://creazilla-store.fra1.digitaloceanspaces.com/icons/3195803/play-square-icon-md.png',
        active: true,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Música',
        description: 'Assinaturas para plataformas de música e áudio',
        image: 'https://images.rawpixel.com/image_png_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3JtNTMzYmF0Y2gyLXNvbGlkLTAxOC5wbmc.png',
        active: true,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Redes Sociais',
        description: 'Créditos para redes sociais e apps de conteúdo',
        image: 'https://cdn3.iconfinder.com/data/icons/social-media-2606/512/social_media-communication-marketing-business-social-media-network-1024.png',
        active: true,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Produtividade',
        description: 'Assinaturas para apps de trabalho e produtividade',
        image: 'https://static.vecteezy.com/system/resources/previews/019/815/724/original/gear-wrench-icon-design-template-vector.jpg',
        active: true,
      },
    }),
  ])
  console.log('✅ Categorias criadas')

  // Criar produtos para cada categoria
  const products = [
    // Mensagens
    {
      name: 'WhatsApp Business Plus',
      description: 'Créditos para WhatsApp Business com recursos avançados',
      price: 15.99,
      image: 'https://cdn.abacus.ai/images/9c5dd9da-6b74-419e-b9dc-c54d62fad9d4.png',
      categoryId: categories[0].id,
    },
    {
      name: 'Telegram Premium - 1 Mês',
      description: 'Assinatura premium do Telegram por 30 dias',
      price: 8.99,
      image: 'https://cdn.abacus.ai/images/3c66bc53-ed71-4d3d-a74c-b80c90c70153.png',
      categoryId: categories[0].id,
    },
    {
      name: 'Signal Premium',
      description: 'Recursos premium para Signal com criptografia avançada',
      price: 12.50,
      image: 'https://cdn.abacus.ai/images/f90ba69c-8a57-46b5-a699-2dfa0065d87e.png',
      categoryId: categories[0].id,
    },

    // Jogos
    {
      name: 'Free Fire - 1080 Diamantes',
      description: 'Pacote de diamantes para Free Fire',
      price: 25.99,
      image: 'https://cdn.abacus.ai/images/9c5dd9da-6b74-419e-b9dc-c54d62fad9d4.png',
      categoryId: categories[1].id,
    },
    {
      name: 'PUBG Mobile - 1800 UC',
      description: 'Unknown Cash para PUBG Mobile',
      price: 45.99,
      image: 'https://cdn.abacus.ai/images/3c66bc53-ed71-4d3d-a74c-b80c90c70153.png',
      categoryId: categories[1].id,
    },
    {
      name: 'Mobile Legends - 2000 Diamantes',
      description: 'Diamantes para Mobile Legends Bang Bang',
      price: 35.99,
      image: 'https://cdn.abacus.ai/images/f90ba69c-8a57-46b5-a699-2dfa0065d87e.png',
      categoryId: categories[1].id,
    },
    {
      name: 'Fortnite V-Bucks - 2800',
      description: 'V-Bucks para Fortnite Battle Royale',
      price: 55.99,
      image: 'https://cdn.abacus.ai/images/9c5dd9da-6b74-419e-b9dc-c54d62fad9d4.png',
      categoryId: categories[1].id,
    },

    // Streaming
    {
      name: 'Netflix Premium - 1 Mês',
      description: 'Assinatura Netflix Premium por 30 dias',
      price: 29.90,
      image: 'https://cdn.abacus.ai/images/3c66bc53-ed71-4d3d-a74c-b80c90c70153.png',
      categoryId: categories[2].id,
    },
    {
      name: 'Disney+ - 3 Meses',
      description: 'Assinatura Disney Plus por 3 meses',
      price: 59.90,
      image: 'https://cdn.abacus.ai/images/f90ba69c-8a57-46b5-a699-2dfa0065d87e.png',
      categoryId: categories[2].id,
    },
    {
      name: 'Prime Video - 1 Mês',
      description: 'Amazon Prime Video por 30 dias',
      price: 19.90,
      image: 'https://cdn.abacus.ai/images/9c5dd9da-6b74-419e-b9dc-c54d62fad9d4.png',
      categoryId: categories[2].id,
    },
    {
      name: 'YouTube Premium - 1 Mês',
      description: 'YouTube Premium sem anúncios por 30 dias',
      price: 24.90,
      image: 'https://cdn.abacus.ai/images/3c66bc53-ed71-4d3d-a74c-b80c90c70153.png',
      categoryId: categories[2].id,
    },

    // Música
    {
      name: 'Spotify Premium - 1 Mês',
      description: 'Spotify Premium sem anúncios por 30 dias',
      price: 21.90,
      image: 'https://cdn.abacus.ai/images/f90ba69c-8a57-46b5-a699-2dfa0065d87e.png',
      categoryId: categories[3].id,
    },
    {
      name: 'Apple Music - 3 Meses',
      description: 'Apple Music por 3 meses',
      price: 49.90,
      image: 'https://cdn.abacus.ai/images/9c5dd9da-6b74-419e-b9dc-c54d62fad9d4.png',
      categoryId: categories[3].id,
    },
    {
      name: 'Deezer Premium - 1 Mês',
      description: 'Deezer Premium por 30 dias',
      price: 19.90,
      image: 'https://cdn.abacus.ai/images/3c66bc53-ed71-4d3d-a74c-b80c90c70153.png',
      categoryId: categories[3].id,
    },

    // Redes Sociais
    {
      name: 'TikTok Coins - 1000',
      description: 'Moedas do TikTok para presentes e interações',
      price: 18.99,
      image: 'https://cdn.abacus.ai/images/f90ba69c-8a57-46b5-a699-2dfa0065d87e.png',
      categoryId: categories[4].id,
    },
    {
      name: 'Instagram Premium Features',
      description: 'Recursos premium para Instagram',
      price: 14.99,
      image: 'https://cdn.abacus.ai/images/9c5dd9da-6b74-419e-b9dc-c54d62fad9d4.png',
      categoryId: categories[4].id,
    },
    {
      name: 'Twitter Blue - 1 Mês',
      description: 'Twitter Blue com verificação por 30 dias',
      price: 39.90,
      image: 'https://cdn.abacus.ai/images/3c66bc53-ed71-4d3d-a74c-b80c90c70153.png',
      categoryId: categories[4].id,
    },

    // Produtividade
    {
      name: 'Microsoft 365 - 1 Mês',
      description: 'Pacote Office 365 por 30 dias',
      price: 35.90,
      image: 'https://cdn.abacus.ai/images/f90ba69c-8a57-46b5-a699-2dfa0065d87e.png',
      categoryId: categories[5].id,
    },
    {
      name: 'Google Workspace - 1 Mês',
      description: 'Google Workspace para produtividade',
      price: 29.90,
      image: 'https://cdn.abacus.ai/images/9c5dd9da-6b74-419e-b9dc-c54d62fad9d4.png',
      categoryId: categories[5].id,
    },
    {
      name: 'Notion Pro - 3 Meses',
      description: 'Notion Pro para organização avançada',
      price: 65.90,
      image: 'https://cdn.abacus.ai/images/3c66bc53-ed71-4d3d-a74c-b80c90c70153.png',
      categoryId: categories[5].id,
    },
  ]

  await prisma.product.createMany({
    data: products,
  })
  console.log('✅ Produtos criados')

  // Criar cupons de desconto
  const coupons = [
    {
      code: 'WELCOME10',
      type: 'PERCENTAGE',
      value: 10,
      minOrderValue: 25.0,
      maxDiscount: 15.0,
      usageLimit: 100,
      active: true,
      expiresAt: new Date('2025-12-31'),
    },
    {
      code: 'PRIMEIRA50',
      type: 'FIXED',
      value: 5.0,
      minOrderValue: 30.0,
      usageLimit: 50,
      active: true,
      expiresAt: new Date('2025-09-30'),
    },
    {
      code: 'MEGA20',
      type: 'PERCENTAGE',
      value: 20,
      minOrderValue: 100.0,
      maxDiscount: 40.0,
      usageLimit: 25,
      active: true,
      expiresAt: new Date('2025-08-31'),
    },
    {
      code: 'FIXO15',
      type: 'FIXED',
      value: 15.0,
      minOrderValue: 50.0,
      usageLimit: 200,
      active: true,
      expiresAt: new Date('2025-11-30'),
    },
    {
      code: 'VIP25',
      type: 'PERCENTAGE',
      value: 25,
      minOrderValue: 150.0,
      maxDiscount: 75.0,
      usageLimit: 10,
      active: true,
      expiresAt: new Date('2025-10-31'),
    },
  ]

  await prisma.coupon.createMany({
    data: coupons,
  })
  console.log('✅ Cupons de desconto criados')

  // Criar configuração inicial do Mercado Pago
  await prisma.mercadoPagoConfig.create({
    data: {
      accessToken: null,
      publicKey: null,
      isActive: false,
    },
  })
  console.log('✅ Configuração inicial do Mercado Pago criada')

  console.log('🎉 Seed concluído com sucesso!')
  
  // Estatísticas
  const totalCategories = await prisma.category.count()
  const totalProducts = await prisma.product.count()
  const totalCoupons = await prisma.coupon.count()
  
  console.log(`📊 Estatísticas:`)
  console.log(`   - ${totalCategories} categorias`)
  console.log(`   - ${totalProducts} produtos`)
  console.log(`   - ${totalCoupons} cupons`)
  console.log(`   - 1 usuário administrador`)
  console.log(`   - 1 configuração Mercado Pago`)
}

main()
  .catch((e) => {
    console.error('❌ Erro durante o seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
