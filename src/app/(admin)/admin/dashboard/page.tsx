import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Building2, 
  Activity,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Database,
  Shield
} from 'lucide-react'

export default function AdminDashboardPage() {
  // Mock data - substituir por dados reais do Supabase
  const systemStats = [
    {
      title: 'Total de Usuários',
      value: '1,284',
      description: '+12% este mês',
      icon: Users,
      trend: '+12%',
      color: 'blue'
    },
    {
      title: 'Workspaces Ativos',
      value: '156',
      description: '+8 novos esta semana',
      icon: Building2,
      trend: '+5%',
      color: 'green'
    },
    {
      title: 'Receita Mensal',
      value: 'R$ 24.680',
      description: '+18% vs mês anterior',
      icon: DollarSign,
      trend: '+18%',
      color: 'emerald'
    },
    {
      title: 'Uptime do Sistema',
      value: '99.9%',
      description: 'Últimos 30 dias',
      icon: Activity,
      trend: '99.9%',
      color: 'purple'
    }
  ]

  const systemAlerts = [
    { type: 'warning', message: 'Backup pendente para 3 workspaces', time: '2 horas atrás' },
    { type: 'info', message: 'Atualização de segurança disponível', time: '1 dia atrás' },
    { type: 'success', message: 'Migração de dados concluída', time: '2 dias atrás' }
  ]

  const recentActivity = [
    { action: 'Novo workspace criado', user: 'Empresa ABC', time: '5 min atrás', status: 'success' },
    { action: 'Usuário suspenso', user: 'user@example.com', time: '1 hora atrás', status: 'warning' },
    { action: 'Plano upgradado', user: 'Startup XYZ', time: '2 horas atrás', status: 'info' },
    { action: 'Backup automatizado', user: 'Sistema', time: '3 horas atrás', status: 'success' }
  ]

  const quickStats = [
    { label: 'Novos usuários hoje', value: '23' },
    { label: 'Tickets de suporte', value: '8' },
    { label: 'Transações processadas', value: '156' },
    { label: 'Armazenamento usado', value: '2.4TB' }
  ]

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard Administrativo
        </h1>
        <p className="mt-2 text-gray-600">
          Visão geral completa do sistema e estatísticas operacionais.
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {systemStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 text-${stat.color}-500`} />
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2 text-orange-500" />
              Alertas do Sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {systemAlerts.map((alert, index) => (
                <div key={index} className={`p-3 rounded-lg ${
                  alert.type === 'warning' ? 'bg-orange-50 border-l-4 border-orange-500' :
                  alert.type === 'info' ? 'bg-blue-50 border-l-4 border-blue-500' :
                  'bg-green-50 border-l-4 border-green-500'
                }`}>
                  <p className={`text-sm font-medium ${
                    alert.type === 'warning' ? 'text-orange-900' :
                    alert.type === 'info' ? 'text-blue-900' :
                    'text-green-900'
                  }`}>
                    {alert.message}
                  </p>
                  <p className={`text-xs ${
                    alert.type === 'warning' ? 'text-orange-700' :
                    alert.type === 'info' ? 'text-blue-700' :
                    'text-green-700'
                  }`}>
                    {alert.time}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Estatísticas Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {quickStats.map((stat, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{stat.label}</span>
                  <span className="text-sm font-semibold text-gray-900">{stat.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button size="sm" className="w-full">
                <Database className="w-3 h-3 mr-1" />
                Backup
              </Button>
              <Button size="sm" variant="outline" className="w-full">
                <Shield className="w-3 h-3 mr-1" />
                Logs
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* System Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Ações do Sistema</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Users className="w-4 h-4 mr-2" />
              Gerenciar Usuários
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Building2 className="w-4 h-4 mr-2" />
              Gerenciar Workspaces
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              Monitorar Sistema
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Shield className="w-4 h-4 mr-2" />
              Configurar Segurança
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Atividade Recente do Sistema</CardTitle>
          <CardDescription>
            Últimas ações e eventos administrativos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.status === 'success' ? 'bg-green-500' :
                  activity.status === 'warning' ? 'bg-orange-500' :
                  'bg-blue-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.action}
                  </p>
                  <p className="text-sm text-gray-500">
                    {activity.user} • {activity.time}
                  </p>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs ${
                  activity.status === 'success' ? 'bg-green-100 text-green-800' :
                  activity.status === 'warning' ? 'bg-orange-100 text-orange-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {activity.status === 'success' ? 'Sucesso' :
                   activity.status === 'warning' ? 'Atenção' : 'Info'}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}