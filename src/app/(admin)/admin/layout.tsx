import { Inter } from 'next/font/google'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AdminSidebar } from '@/components/admin/sidebar'

const inter = Inter({ subsets: ['latin'] })

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={inter.className}>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gray-50">
          {/* Admin Sidebar */}
          <AdminSidebar />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Admin Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
              <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                  <div className="flex items-center space-x-4">
                    <h1 className="text-xl font-semibold text-gray-900">
                      Painel Administrativo
                    </h1>
                    <span className="px-2 py-1 text-xs bg-red-100 text-red-600 rounded-md font-medium">
                      ADMIN
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    {/* TODO: Adicionar notificações admin, configurações globais, etc. */}
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Sistema Online</span>
                    </div>
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-xs">A</span>
                    </div>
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