import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function createTestUser() {
  console.log('👤 Criando usuário teste para área administrativa...')

  try {
    // Verificar se o usuário já existe
    const existingUser = await prisma.user.findUnique({
      where: { email: 'admin@teste.com' }
    })

    if (existingUser) {
      console.log('⚠️  Usuário teste já existe!')
      console.log('📧 Email: admin@teste.com')
      console.log('🔑 Senha: admin123')
      return
    }

    // Criar hash da senha
    const hashedPassword = await bcrypt.hash('admin123', 12)

    // Criar usuário teste
    const testUser = await prisma.user.create({
      data: {
        name: 'Administrador Teste',
        email: 'admin@teste.com',
        password: hashedPassword,
        role: 'ADMIN',
      },
    })

    console.log('✅ Usuário teste criado com sucesso!')
    console.log('📧 Email: admin@teste.com')
    console.log('🔑 Senha: admin123')
    console.log('👑 Função: ADMIN')
    console.log('\n🌐 Acesse: http://localhost:3000/auth/signin')

  } catch (error) {
    console.error('❌ Erro ao criar usuário teste:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createTestUser()
