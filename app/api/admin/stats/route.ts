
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

    const [totalOrders, totalRevenue, totalProducts, totalCustomers] = await Promise.all([
      // Total de pedidos
      prisma.order.count(),
      
      // Receita total (apenas pedidos pagos)
      prisma.order.aggregate({
        where: { paymentStatus: 'PAID' },
        _sum: { total: true }
      }),
      
      // Total de produtos ativos
      prisma.product.count({
        where: { active: true }
      }),
      
      // Total de clientes únicos
      prisma.order.groupBy({
        by: ['customerEmail'],
        _count: true
      })
    ])

    return NextResponse.json({
      totalOrders,
      totalRevenue: Number(totalRevenue._sum.total) || 0,
      totalProducts,
      totalCustomers: totalCustomers.length
    })

  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
