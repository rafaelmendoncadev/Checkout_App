
'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CartItemComponent } from '@/components/cart-item'
import { useCart } from '@/lib/cart-context'
import { ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CarrinhoPage() {
  const { items, getTotal, getItemCount, clearCart } = useCart()
  const router = useRouter()
  const total = getTotal()
  const itemCount = getItemCount()

  if (items.length === 0) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="text-center py-16">
          <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
          <h1 className="text-3xl font-bold mb-4">Seu carrinho está vazio</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Adicione alguns produtos incríveis ao seu carrinho
          </p>
          <Link href="/">
            <Button size="lg" className="text-lg px-8">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Continuar Comprando
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Carrinho de Compras</h1>
          <p className="text-muted-foreground mt-2">
            {itemCount} {itemCount === 1 ? 'item' : 'itens'} no carrinho
          </p>
        </div>
        <Link href="/">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continuar Comprando
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items do Carrinho */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Itens do Pedido</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={clearCart}
                  className="text-destructive hover:text-destructive"
                >
                  Limpar Carrinho
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-0">
              {items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Resumo do Pedido */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="truncate mr-2">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-medium">
                      R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                ))}
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Taxas:</span>
                  <span>R$ 0,00</span>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-primary">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <Button 
                className="w-full text-lg py-6" 
                size="lg"
                onClick={() => router.push('/checkout')}
              >
                <CreditCard className="h-5 w-5 mr-2" />
                Finalizar Compra
              </Button>
              
              {total >= 50 && (
                <Badge className="w-full justify-center" variant="secondary">
                  ✨ Frete grátis para produtos digitais
                </Badge>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
