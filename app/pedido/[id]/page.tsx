
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CheckCircle, Clock, CreditCard, Package, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { prisma } from '@/lib/db'

interface OrderPageProps {
  params: {
    id: string
  }
}

async function getOrder(id: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true
          }
        },
        coupon: true
      }
    })
    
    return order
  } catch (error) {
    return null
  }
}

function getStatusInfo(status: string, paymentStatus: string) {
  if (paymentStatus === 'PAID') {
    return {
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      title: 'Pagamento Aprovado',
      description: 'Seu pedido foi processado com sucesso!'
    }
  }
  
  if (paymentStatus === 'FAILED') {
    return {
      icon: CreditCard,
      color: 'text-red-600', 
      bgColor: 'bg-red-100',
      title: 'Pagamento Recusado',
      description: 'Houve um problema com o pagamento. Tente novamente.'
    }
  }
  
  return {
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100', 
    title: 'Aguardando Pagamento',
    description: 'Seu pedido está sendo processado...'
  }
}

export default async function OrderPage({ params }: OrderPageProps) {
  const order = await getOrder(params.id)
  
  if (!order) {
    notFound()
  }

  const statusInfo = getStatusInfo(order.status, order.paymentStatus)
  const StatusIcon = statusInfo.icon

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar à Loja
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Pedido #{order.id.slice(-8)}</h1>
          <p className="text-muted-foreground">
            Criado em {order.createdAt.toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: '2-digit', 
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Status e Detalhes */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status do Pedido */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${statusInfo.bgColor}`}>
                  <StatusIcon className={`h-6 w-6 ${statusInfo.color}`} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{statusInfo.title}</h3>
                  <p className="text-muted-foreground">{statusInfo.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dados do Cliente */}
          <Card>
            <CardHeader>
              <CardTitle>Dados do Cliente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <span className="font-medium">Nome:</span> {order.customerName}
              </div>
              <div>
                <span className="font-medium">Email:</span> {order.customerEmail}
              </div>
              {order.customerPhone && (
                <div>
                  <span className="font-medium">Telefone:</span> {order.customerPhone}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Itens do Pedido */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Itens do Pedido
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-2">
                    <div className="flex-1">
                      <h4 className="font-medium">{item.product.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        Quantidade: {item.quantity} × R$ {item.price.toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumo Financeiro */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Resumo Financeiro</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>R$ {order.subtotal.toFixed(2).replace('.', ',')}</span>
                </div>
                
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>
                      Desconto {order.coupon ? `(${order.coupon.code})` : ''}:
                    </span>
                    <span>-R$ {order.discountAmount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}
              </div>
              
              <Separator />
              
              <div className="flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span className="text-primary">
                  R$ {order.total.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <div className="pt-4">
                <Badge 
                  variant={order.paymentStatus === 'PAID' ? 'default' : 'secondary'}
                  className="w-full justify-center"
                >
                  {order.paymentStatus === 'PAID' && 'Pagamento Aprovado'}
                  {order.paymentStatus === 'PENDING' && 'Aguardando Pagamento'}
                  {order.paymentStatus === 'FAILED' && 'Pagamento Recusado'}
                </Badge>
              </div>

              {order.paymentStatus === 'PENDING' && (
                <div className="pt-4">
                  <Button 
                    className="w-full" 
                    onClick={() => window.location.reload()}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Tentar Pagamento Novamente
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
