
import { Suspense } from 'react'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Search, Filter } from 'lucide-react'
import { prisma } from '@/lib/db'

interface SearchParams {
  searchParams: {
    category?: string
    search?: string
  }
}

async function getProducts(categoryId?: string, search?: string) {
  const products = await prisma.product.findMany({
    where: {
      active: true,
      ...(categoryId && categoryId !== 'all' && { categoryId }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
    },
    include: {
      category: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
  
  return products
}

async function getCategories() {
  const categories = await prisma.category.findMany({
    where: { active: true },
    orderBy: { name: 'asc' },
  })
  
  return categories
}

function ProductSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="aspect-video w-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-8 w-full" />
      </div>
    </div>
  )
}

function ProductGrid({ categoryId, search }: { categoryId?: string; search?: string }) {
  return (
    <Suspense fallback={
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    }>
      <ProductList categoryId={categoryId} search={search} />
    </Suspense>
  )
}

async function ProductList({ categoryId, search }: { categoryId?: string; search?: string }) {
  const products = await getProducts(categoryId, search)
  
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground">Nenhum produto encontrado.</p>
        <p className="text-sm text-muted-foreground mt-2">
          Tente ajustar os filtros ou pesquisar por outro termo.
        </p>
      </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          description={product.description ?? undefined}
          price={product.price}
          image={product.image ?? undefined}
          categoryName={product.category.name}
        />
      ))}
    </div>
  )
}

async function CategoryFilter() {
  const categories = await getCategories()
  
  return (
    <Select defaultValue="all">
      <SelectTrigger className="w-full sm:w-48">
        <SelectValue placeholder="Todas as categorias" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">Todas as categorias</SelectItem>
        {categories.map((category) => (
          <SelectItem key={category.id} value={category.id}>
            {category.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function HomePage({ searchParams }: SearchParams) {
  const { category, search } = searchParams

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Recargas Digitais Instantâneas
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Recarregue seus aplicativos favoritos, jogos, streaming e muito mais de forma rápida e segura
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Pesquisar produtos..."
            className="pl-10"
            defaultValue={search}
          />
        </div>
        <Suspense fallback={<Skeleton className="h-10 w-48" />}>
          <CategoryFilter />
        </Suspense>
      </div>

      {/* Active Filters */}
      {(category && category !== 'all') || search ? (
        <div className="flex items-center gap-2 mb-6">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Filtros ativos:</span>
          {search && (
            <Badge variant="secondary">
              Busca: "{search}"
            </Badge>
          )}
          {category && category !== 'all' && (
            <Badge variant="secondary">
              Categoria selecionada
            </Badge>
          )}
        </div>
      ) : null}

      {/* Products Grid */}
      <ProductGrid categoryId={category} search={search} />
    </div>
  )
}
