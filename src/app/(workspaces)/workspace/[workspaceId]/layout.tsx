import { Inter } from 'next/font/google'
import { SidebarProvider } from '@/components/ui/sidebar'
import { WorkspaceSidebar } from '@/components/workspace/sidebar'

const inter = Inter({ subsets: ['latin'] })

export default function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { workspaceId: string }
}) {
  return (
    <div className={inter.className}>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gray-50">
          {/* Sidebar */}
          <WorkspaceSidebar workspaceId={params.workspaceId} />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
              <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                  <div className="flex items-center space-x-4">
                    <h1 className="text-xl font-semibold text-gray-900">
                      Workspace
                    </h1>
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-md">
                      {params.workspaceId}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    {/* TODO: Adicionar notificações, perfil do usuário, etc. */}
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  </div>
                </div>
              </div>
            </header>
            
            {/* Page Content */}
            <main className="flex-1 overflow-y-auto">
              <div className="py-6">
                {children}
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  )
}