
'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { 
  Settings, 
  CreditCard, 
  Save, 
  AlertCircle, 
  CheckCircle,
  Package,
  ShoppingCart,
  Users,
  TrendingUp
} from 'lucide-react'
import { toast } from 'sonner'

interface MercadoPagoConfig {
  accessToken: string
  publicKey: string
  isActive: boolean
}

interface Stats {
  totalOrders: number
  totalRevenue: number
  totalProducts: number
  totalCustomers: number
}

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [config, setConfig] = useState<MercadoPagoConfig>({
    accessToken: '',
    publicKey: '',
    isActive: false
  })
  const [stats, setStats] = useState<Stats>({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalCustomers: 0
  })
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/auth/signin')
      return
    }

    loadConfig()
    loadStats()
  }, [session, status, router])

  const loadConfig = async () => {
    try {
      const response = await fetch('/api/admin/mercadopago')
      const data = await response.json()
      
      if (response.ok) {
        setConfig(data)
      }
    } catch (error) {
      console.error('Erro ao carregar configuração:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const loadStats = async () => {
    try {
      const response = await fetch('/api/admin/stats')
      const data = await response.json()
      
      if (response.ok) {
        setStats(data)
      }
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error)
    }
  }

  const handleSaveConfig = async () => {
    setIsSaving(true)
    
    try {
      const response = await fetch('/api/admin/mercadopago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      })

      if (response.ok) {
        toast.success('Configuração salva com sucesso!')
      } else {
        throw new Error('Erro ao salvar configuração')
      }
    } catch (error) {
      toast.error('Erro ao salvar configuração')
    } finally {
      setIsSaving(false)
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Carregando painel administrativo...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Settings className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Painel Administrativo</h1>
          <p className="text-muted-foreground">
            Gerencie as configurações da sua loja
          </p>
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="mercadopago">Mercado Pago</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {/* Estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <ShoppingCart className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Total de Pedidos
                    </p>
                    <p className="text-2xl font-bold">{stats.totalOrders}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 rounded-full">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Receita Total
                    </p>
                    <p className="text-2xl font-bold">
                      R$ {stats.totalRevenue.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Package className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Produtos Ativos
                    </p>
                    <p className="text-2xl font-bold">{stats.totalProducts}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-100 rounded-full">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Clientes Únicos
                    </p>
                    <p className="text-2xl font-bold">{stats.totalCustomers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Status do Sistema */}
          <Card>
            <CardHeader>
              <CardTitle>Status do Sistema</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  <span>Mercado Pago</span>
                </div>
                <Badge variant={config.isActive ? "default" : "secondary"}>
                  {config.isActive ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Configurado
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Não Configurado
                    </>
                  )}
                </Badge>
              </div>
              
              <Separator />
              
              {!config.isActive && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Configure suas credenciais do Mercado Pago na aba correspondente 
                    para começar a processar pagamentos.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mercadopago" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Configuração do Mercado Pago
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Configure suas credenciais para processar pagamentos
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Para obter suas credenciais, acesse o{' '}
                  <a 
                    href="https://www.mercadopago.com.br/developers" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Mercado Pago Developers
                  </a>{' '}
                  e crie uma aplicação.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="accessToken">Access Token *</Label>
                  <Input
                    id="accessToken"
                    type="password"
                    value={config.accessToken}
                    onChange={(e) => setConfig(prev => ({ 
                      ...prev, 
                      accessToken: e.target.value 
                    }))}
                    placeholder="APP_USR-..."
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Token de acesso para processar pagamentos (ambiente de produção)
                  </p>
                </div>

                <div>
                  <Label htmlFor="publicKey">Public Key *</Label>
                  <Input
                    id="publicKey"
                    value={config.publicKey}
                    onChange={(e) => setConfig(prev => ({ 
                      ...prev, 
                      publicKey: e.target.value 
                    }))}
                    placeholder="APP_USR-..."
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Chave pública para inicializar o SDK
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={config.isActive}
                    onChange={(e) => setConfig(prev => ({ 
                      ...prev, 
                      isActive: e.target.checked 
                    }))}
                    className="rounded"
                  />
                  <Label htmlFor="isActive">
                    Ativar integração com Mercado Pago
                  </Label>
                </div>
              </div>

              <Button 
                onClick={handleSaveConfig}
                disabled={isSaving || !config.accessToken || !config.publicKey}
                className="w-full sm:w-auto"
              >
                {isSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Configuração
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
