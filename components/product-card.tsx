
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { toast } from 'sonner'

interface ProductCardProps {
  id: string
  name: string
  description?: string
  price: number
  image?: string
  categoryName: string
}

export function ProductCard({ id, name, description, price, image, categoryName }: ProductCardProps) {
  const { addItem } = useCart()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = async () => {
    setIsAdding(true)
    
    addItem({
      id,
      name,
      price,
      image
    })
    
    toast.success('Produto adicionado ao carrinho!', {
      duration: 2000,
    })
    
    setTimeout(() => setIsAdding(false), 1000)
  }

  return (
    <Card className="group h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
      <div className="relative aspect-video bg-muted overflow-hidden">
        {image && (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        <Badge className="absolute top-2 left-2 bg-primary/90">
          {categoryName}
        </Badge>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{name}</h3>
        {description && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {description}
          </p>
        )}
        <div className="text-2xl font-bold text-primary">
          R$ {price.toFixed(2).replace('.', ',')}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full transition-all duration-200"
          size="lg"
        >
          {isAdding ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Adicionado!
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Adicionar ao Carrinho
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
