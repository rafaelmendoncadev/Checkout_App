
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const session = await getServerSession()
    
    if (!session) {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 401 }
      )
    }

    const config = await prisma.mercadoPagoConfig.findFirst()
    
    if (!config) {
      return NextResponse.json({
        accessToken: '',
        publicKey: '',
        isActive: false
      })
    }

    // Mascarar as credenciais para exibição
    return NextResponse.json({
      accessToken: config.accessToken ? '***' + config.accessToken.slice(-8) : '',
      publicKey: config.publicKey ? '***' + config.publicKey.slice(-8) : '',
      isActive: config.isActive
    })

  } catch (error) {
    console.error('Erro ao buscar configuração:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession()
    
    if (!session) {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 401 }
      )
    }

    const { accessToken, publicKey, isActive } = await request.json()

    if (!accessToken || !publicKey) {
      return NextResponse.json(
        { error: 'Access Token e Public Key são obrigatórios' },
        { status: 400 }
      )
    }

    // Verificar se já existe uma configuração
    const existingConfig = await prisma.mercadoPagoConfig.findFirst()

    if (existingConfig) {
      // Atualizar configuração existente
      await prisma.mercadoPagoConfig.update({
        where: { id: existingConfig.id },
        data: {
          accessToken,
          publicKey,
          isActive,
        }
      })
    } else {
      // Criar nova configuração
      await prisma.mercadoPagoConfig.create({
        data: {
          accessToken,
          publicKey,
          isActive,
        }
      })
    }

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Erro ao salvar configuração:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
