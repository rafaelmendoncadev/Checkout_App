
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const { items, customer, couponId, subtotal, discountAmount, total } = await request.json()

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Carrinho vazio' },
        { status: 400 }
      )
    }

    if (!customer.customerName || !customer.customerEmail) {
      return NextResponse.json(
        { error: 'Dados do cliente são obrigatórios' },
        { status: 400 }
      )
    }

    // Criar o pedido
    const order = await prisma.order.create({
      data: {
        customerName: customer.customerName,
        customerEmail: customer.customerEmail,
        customerPhone: customer.customerPhone || null,
        subtotal,
        discountAmount,
        total,
        couponId: couponId || null,
        status: 'PENDING',
        paymentStatus: 'PENDING',
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          }))
        }
      },
      include: {
        items: {
          include: {
            product: true
          }
        },
        coupon: true
      }
    })

    // Se foi usado um cupom, incrementar o contador de uso
    if (couponId) {
      await prisma.coupon.update({
        where: { id: couponId },
        data: {
          usedCount: { increment: 1 }
        }
      })
    }

    // Aqui seria onde integraria com o Mercado Pago para criar o pagamento
    // Por enquanto, vamos simular o processo
    
    return NextResponse.json({
      success: true,
      orderId: order.id,
      order: {
        id: order.id,
        total: order.total,
        status: order.status,
        paymentStatus: order.paymentStatus,
      }
    })

  } catch (error) {
    console.error('Erro ao criar pedido:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
