import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Building2, Users, BarChart3, Shield } from 'lucide-react'

export default async function HomePage() {
  // Verificar se o usuário está autenticado
  const supabase = await createClient()
  
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Se há sessão, redirecionar baseado no tipo de usuário
  if (session) {
    // TODO: Buscar role do usuário da tabela profiles
    // const { data: profile } = await supabase
    //   .from('profiles')
    //   .select('role, workspace_id')
    //   .eq('id', session.user.id)
    //   .single()

    // A lógica de redirecionamento agora é feita no middleware
    // Se chegou até aqui com sessão, o middleware falhará em redirecionar
    // Isso não deveria acontecer, mas vamos redirecionar para um padrão
    redirect('/login')
  }

  // Se não há sessão, mostrar página de boas-vindas
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Linkko Dash</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost">Entrar</Button>
              </Link>
              <Link href="/register">
                <Button>Começar Agora</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Gerencie seus projetos
            <br />
            <span className="text-blue-600">de forma inteligente</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Plataforma completa para gestão de workspaces, projetos e equipes. 
            Simplifique seu fluxo de trabalho e aumente a produtividade.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/register">
              <Button size="lg" className="px-8">
                Criar Conta Gratuita
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="px-8">
                Fazer Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Tudo que você precisa em um só lugar
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Recursos poderosos para gerenciar seus projetos e equipes de forma eficiente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Workspaces</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Organize projetos em workspaces dedicados para cada equipe ou cliente.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Gestão de Equipes</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Gerencie membros, permissões e colaboração em tempo real.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Relatórios</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Acompanhe o progresso com relatórios detalhados e métricas.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>Segurança</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Proteção avançada com autenticação e controle de acesso.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Pronto para começar?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Junte-se a milhares de equipes que já usam o Linkko Dash.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="px-8">
              Criar Conta Gratuita
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2025 Linkko Dash. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
