'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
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
  FolderOpen,
  Users,
  Settings,
  BarChart3,
  FileText,
  Calendar
} from 'lucide-react'

interface WorkspaceSidebarProps {
  workspaceId: string
}

const navigationItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home,
  },
  {
    title: 'Projetos',
    href: '/projects',
    icon: FolderOpen,
  },
  {
    title: 'Equipe',
    href: '/team',
    icon: Users,
  },
  {
    title: 'Relatórios',
    href: '/reports',
    icon: BarChart3,
  },
  {
    title: 'Documentos',
    href: '/documents',
    icon: FileText,
  },
  {
    title: 'Agenda',
    href: '/calendar',
    icon: Calendar,
  },
  {
    title: 'Configurações',
    href: '/settings',
    icon: Settings,
  },
]

export function WorkspaceSidebar({ workspaceId }: WorkspaceSidebarProps) {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-gray-200 p-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-semibold text-sm">L</span>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">Linkko Dash</h2>
            <p className="text-xs text-gray-500">Workspace</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarMenu>
          {navigationItems.map((item) => {
            const href = `/workspace/${workspaceId}${item.href}`
            const isActive = pathname === href
            
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={isActive}>
                  <Link href={href} className="flex items-center space-x-3">
                    <item.icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              Usuário
            </p>
            <p className="text-xs text-gray-500 truncate">
              user@example.com
            </p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}