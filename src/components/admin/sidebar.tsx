'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarFooter
} from '@/components/ui/sidebar'
import { 
  Home,
  Users,
  Building2,
  Settings,
  BarChart3,
  Shield,
  Database,
  CreditCard,
  Activity,
  Bell
} from 'lucide-react'

const adminNavigationItems = [
  {
    title: 'Dashboard',
    href: '/admin/dashboard',
    icon: Home,
  },
  {
    title: 'Usuários',
    href: '/admin/users',
    icon: Users,
  },
  {
    title: 'Workspaces',
    href: '/admin/workspaces',
    icon: Building2,
  },
  {
    title: 'Relatórios',
    href: '/admin/reports',
    icon: BarChart3,
  },
  {
    title: 'Faturamento',
    href: '/admin/billing',
    icon: CreditCard,
  },
  {
    title: 'Monitoramento',
    href: '/admin/monitoring',
    icon: Activity,
  },
  {
    title: 'Backup & BD',
    href: '/admin/database',
    icon: Database,
  },
  {
    title: 'Segurança',
    href: '/admin/security',
    icon: Shield,
  },
  {
    title: 'Notificações',
    href: '/admin/notifications',
    icon: Bell,
  },
  {
    title: 'Configurações',
    href: '/admin/settings',
    icon: Settings,
  },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="bg-gray-900 border-r border-gray-800">
      <SidebarHeader className="border-b border-gray-800 p-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div>
            <h2 className="font-semibold text-white">Linkko Admin</h2>
            <p className="text-xs text-gray-400">Painel Administrativo</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarMenu>
          {adminNavigationItems.map((item) => {
            const isActive = pathname === item.href
            
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={isActive}>
                  <Link href={item.href} className="flex items-center space-x-3 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md p-2 transition-colors">
                    <item.icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t border-gray-800 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-xs">A</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              Administrador
            </p>
            <p className="text-xs text-gray-400 truncate">
              admin@linkko.com
            </p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}