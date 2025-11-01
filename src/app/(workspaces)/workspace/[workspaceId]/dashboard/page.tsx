import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  BarChart3, 
  Users, 
  FolderOpen, 
  TrendingUp,
  Calendar,
  Bell
} from 'lucide-react'

interface DashboardPageProps {
  params: {
    workspaceId: string
  }
}

export default function ClientDashboardPage({ params }: DashboardPageProps) {
  const { workspaceId } = params

  // Mock data - substituir por dados reais do Supabase
  const stats = [
    {
      title: 'Projetos Ativos',
      value: '12',
      description: '+2 este mês',
      icon: FolderOpen,
      trend: '+12%'
    },
    {
      title: 'Membros da Equipe',
      value: '8',
      description: '2 novos membros',
      icon: Users,
      trend: '+25%'
    },
    {
      title: 'Tarefas Concluídas',
      value: '84',
      description: 'Esta semana',
      icon: BarChart3,
      trend: '+18%'
    },
    {
      title: 'Reuniões Agendadas',
      value: '5',
      description: 'Próximos 7 dias',
      icon: Calendar,
      trend: '+5%'
    }
  ]

  const recentActivity = [
    { action: 'Novo projeto criado', project: 'Website Redesign', time: '2 horas atrás' },
    { action: 'Tarefa concluída', project: 'Mobile App', time: '4 horas atrás' },
    { action: 'Reunião agendada', project: 'Strategy Meeting', time: '1 dia atrás' },
    { action: 'Membro adicionado', project: 'Team Expansion', time: '2 dias atrás' }
  ]

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard - Workspace {workspaceId}
        </h1>
        <p className="mt-2 text-gray-600">
          Bem-vindo de volta! Aqui está um resumo das suas atividades.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <p className="text-xs text-gray-500 flex items-center mt-1">
                <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
                <span className="text-green-600 font-medium">{stat.trend}</span>
                <span className="ml-1">{stat.description}</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Atividade Recente</CardTitle>
              <CardDescription>
                Últimas ações realizadas no workspace
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-500">
                        {activity.project} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button variant="outline" className="w-full">
                  Ver Todas as Atividades
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Notifications */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start">
                <FolderOpen className="w-4 h-4 mr-2" />
                Novo Projeto
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Convidar Membro
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="w-4 h-4 mr-2" />
                Agendar Reunião
              </Button>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="w-4 h-4 mr-2" />
                Notificações
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">
                    Nova versão disponível
                  </p>
                  <p className="text-xs text-blue-700">
                    Atualize para a versão 2.1
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm font-medium text-green-900">
                    Backup concluído
                  </p>
                  <p className="text-xs text-green-700">
                    Todos os dados foram salvos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}