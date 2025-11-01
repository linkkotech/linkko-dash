import { createClient } from '@/lib/supabase/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  try {
    // Criar cliente Supabase para middleware
    const { supabase, response } = createClient(request)

    // Verificar sessão atual
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser()

    // Tratar como sessão para compatibilidade com o código existente
    const session = user ? { user } : null

    if (userError) {
      console.error('Error getting user:', userError)
    }

    const { pathname } = request.nextUrl

    // Rotas públicas que não precisam de autenticação
    const publicRoutes = ['/login', '/register', '/forgot-password']
    const isPublicRoute = publicRoutes.includes(pathname)

    // Rotas de autenticação
    const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register')

    // Rotas administrativas
    const isAdminRoute = pathname.startsWith('/admin')

    // Rotas de workspace
    const isWorkspaceRoute = pathname.startsWith('/workspace')

    // Se não há sessão e a rota não é pública, redirecionar para login
    if (!session && !isPublicRoute) {
      const redirectUrl = new URL('/login', request.url)
      return NextResponse.redirect(redirectUrl)
    }

    // Se há sessão e está tentando acessar rota de auth, redirecionar
    if (session && isAuthRoute) {
      // TODO: Implementar lógica para determinar se é admin ou cliente
      // Por enquanto, redirecionar para uma rota padrão
      const redirectUrl = new URL('/', request.url)
      return NextResponse.redirect(redirectUrl)
    }

    // Verificações específicas para usuários autenticados
    if (session) {
      try {
        // 1. Buscar o perfil do usuário para obter o role GLOBAL
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single()

        if (profileError) {
          console.error('Error fetching profile:', profileError)
          // Se não conseguir buscar o perfil, redirecionar para login
          const redirectUrl = new URL('/login', request.url)
          return NextResponse.redirect(redirectUrl)
        }

        // 2. Redirecionamento inteligente baseado no role
        if (profile?.role === 'superadmin') {
          // Se é rota de workspace mas usuário é superadmin
          if (isWorkspaceRoute) {
            const redirectUrl = new URL('/admin/dashboard', request.url)
            return NextResponse.redirect(redirectUrl)
          }

          // Se está acessando a raiz, redirecionar para admin
          if (pathname === '/') {
            const redirectUrl = new URL('/admin/dashboard', request.url)
            return NextResponse.redirect(redirectUrl)
          }
        } else {
          // Usuário normal - buscar workspace via workspace_members
          
          // Se é rota admin mas usuário não é superadmin
          if (isAdminRoute) {
            // Buscar primeiro workspace do usuário
            const { data: workspaceMember } = await supabase
              .from('workspace_members')
              .select('workspace_id')
              .eq('profile_id', session.user.id)
              .limit(1)
              .single()

            if (workspaceMember) {
              const redirectUrl = new URL(`/workspace/${workspaceMember.workspace_id}/dashboard`, request.url)
              return NextResponse.redirect(redirectUrl)
            } else {
              // TODO: Se for um usuário sem workspace, redirecionar para onboarding
              const redirectUrl = new URL('/onboarding/create-workspace', request.url)
              return NextResponse.redirect(redirectUrl)
            }
          }

          // Se está acessando a raiz, buscar workspace e redirecionar
          if (pathname === '/') {
            const { data: workspaceMember } = await supabase
              .from('workspace_members')
              .select('workspace_id')
              .eq('profile_id', session.user.id)
              .limit(1)
              .single()

            if (workspaceMember) {
              // Se encontrar um workspace, redireciona para ele
              const redirectUrl = new URL(`/workspace/${workspaceMember.workspace_id}/dashboard`, request.url)
              return NextResponse.redirect(redirectUrl)
            } else {
              // TODO: Se for um usuário sem workspace, redirecionar para onboarding
              const redirectUrl = new URL('/onboarding/create-workspace', request.url)
              return NextResponse.redirect(redirectUrl)
            }
          }
        }

      } catch (profileError) {
        console.error('Error in middleware profile lookup:', profileError)
        // Em caso de erro na busca, permitir acesso mas log para investigação
      }
    }

    // Retornar a response (pode conter cookies atualizados)
    return response

  } catch (error) {
    console.error('Middleware error:', error)
    
    // Em caso de erro, permitir que a requisição continue
    // mas log do erro para investigação
    return NextResponse.next()
  }
}

export const config = {
  /*
   * Match all request paths except for the ones starting with:
   * - _next/static (static files)
   * - _next/image (image optimization files)
   * - favicon.ico (favicon file)
   * - public folder
   */
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}