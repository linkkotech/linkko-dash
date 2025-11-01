import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={`${inter.className} min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100`}>
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          {/* Logo Area */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Linkko Dash</h1>
            <p className="mt-2 text-sm text-gray-600">
              Gerencie seus workspaces e projetos
            </p>
          </div>
          
          {/* Auth Content */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            {children}
          </div>
          
          {/* Footer */}
          <div className="text-center text-xs text-gray-500">
            © 2025 Linkko Dash. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </div>
  )
}