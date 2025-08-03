
import { User } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: User & {
      id: string
      role: string
    }
  }
  
  interface User {
    role: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: string
  }
}

export interface Product {
  id: string
  name: string
  description?: string
  price: number
  image?: string
  active: boolean
  categoryId: string
  category: Category
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  description?: string
  image?: string
  active: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Coupon {
  id: string
  code: string
  type: 'PERCENTAGE' | 'FIXED'
  value: number
  minOrderValue?: number
  maxDiscount?: number
  usageLimit?: number
  usedCount: number
  active: boolean
  expiresAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone?: string
  subtotal: number
  discountAmount: number
  total: number
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED'
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED'
  paymentMethod?: string
  mercadoPagoId?: string
  couponId?: string
  coupon?: Coupon
  items: OrderItem[]
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  quantity: number
  price: number
  orderId: string
  productId: string
  product: Product
  createdAt: Date
}

export interface MercadoPagoConfig {
  id: string
  accessToken?: string
  publicKey?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
