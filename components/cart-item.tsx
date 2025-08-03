
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Trash2, Plus, Minus } from 'lucide-react'
import { useCart, CartItem } from '@/lib/cart-context'

interface CartItemProps {
  item: CartItem
}

export function CartItemComponent({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()
  const [quantity, setQuantity] = useState(item.quantity)

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return
    setQuantity(newQuantity)
    updateQuantity(item.id, newQuantity)
  }

  const handleInputChange = (value: string) => {
    const num = parseInt(value) || 1
    handleQuantityChange(num)
  }

  return (
    <div className="flex items-center space-x-4 py-4 border-b">
      <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted">
        {item.image && (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="64px"
          />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm sm:text-base truncate">{item.name}</h3>
        <p className="text-lg font-semibold text-primary mt-1">
          R$ {item.price.toFixed(2).replace('.', ',')}
        </p>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleQuantityChange(quantity - 1)}
          disabled={quantity <= 1}
        >
          <Minus className="h-3 w-3" />
        </Button>
        
        <Input
          type="number"
          value={quantity}
          onChange={(e) => handleInputChange(e.target.value)}
          className="w-16 text-center"
          min="1"
        />
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleQuantityChange(quantity + 1)}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
      
      <div className="text-right">
        <p className="font-semibold">
          R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => removeItem(item.id)}
          className="text-destructive hover:text-destructive mt-1"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
