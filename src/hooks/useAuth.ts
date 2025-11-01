'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { AuthError as SupabaseAuthError } from '@supabase/supabase-js'

interface AuthError {
  message: string
  type: 'auth' | 'network' | 'validation'
}

interface UseAuthReturn {
  signInWithPassword: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, metadata?: { full_name?: string }) => Promise<void>
  signOut: () => Promise<void>
  isLoading: boolean
  error: AuthError | null
  clearError: () => void
}

export function useAuth(): UseAuthReturn {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<AuthError | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const clearError = () => {
    setError(null)
  }

  const handleAuthError = (err: unknown): AuthError => {
    console.error('Auth error:', err)

    // Se é um erro do Supabase Auth
    if (err && typeof err === 'object' && 'message' in err) {
      const supabaseError = err as SupabaseAuthError
      
      // Mapear erros comuns do Supabase para mensagens amigáveis
      switch (supabaseError.message) {
        case 'Invalid login credentials':
          return {
            message: 'Email ou senha incorretos. Verifique suas credenciais.',
            type: 'auth'
          }
        case 'Email not confirmed':
          return {
            message: 'Email não confirmado. Verifique sua caixa de entrada.',
            type: 'auth'
          }
        case 'User already registered':
          return {
            message: 'Este email já está cadastrado. Tente fazer login.',
            type: 'auth'
          }
        case 'Password should be at least 6 characters':
          return {
            message: 'A senha deve ter pelo menos 6 caracteres.',
            type: 'validation'
          }
        default:
          return {
            message: supabaseError.message || 'Erro de autenticação. Tente novamente.',
            type: 'auth'
          }
      }
    }

    // Erro de rede ou desconhecido
    if (err instanceof Error) {
      return {
        message: err.message.includes('fetch') 
          ? 'Erro de conexão. Verifique sua internet.' 
          : 'Erro inesperado. Tente novamente.',
        type: 'network'
      }
    }

    return {
      message: 'Erro inesperado. Tente novamente.',
      type: 'network'
    }
  }

  const signInWithPassword = async (email: string, password: string): Promise<void> => {
    try {
      setIsLoading(true)
      setError(null)

      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      })

      if (authError) {
        throw authError
      }

      if (!data.user) {
        throw new Error('Falha na autenticação. Usuário não encontrado.')
      }

      // Forçar o middleware a reavaliar a sessão
      router.refresh()

      console.log('Login successful:', data.user.email)

    } catch (err) {
      const authError = handleAuthError(err)
      setError(authError)
      throw authError // Re-throw para que o componente possa tratar se necessário
    } finally {
      setIsLoading(false)
    }
  }

  const signUp = async (
    email: string, 
    password: string, 
    metadata?: { full_name?: string }
  ): Promise<void> => {
    try {
      setIsLoading(true)
      setError(null)

      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: metadata?.full_name || email.split('@')[0]
          }
        }
      })

      if (authError) {
        throw authError
      }

      if (!data.user) {
        throw new Error('Falha no registro. Tente novamente.')
      }

      // Nota: O perfil será criado automaticamente pela Edge Function
      // que configuramos anteriormente (create-profile-on-signup)

      console.log('Registration successful:', data.user.email)

      // Não fazer refresh aqui pois o usuário pode precisar confirmar email

    } catch (err) {
      const authError = handleAuthError(err)
      setError(authError)
      throw authError
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async (): Promise<void> => {
    try {
      setIsLoading(true)
      setError(null)

      const { error: authError } = await supabase.auth.signOut()

      if (authError) {
        throw authError
      }

      // Limpar qualquer estado local se necessário
      clearError()

      // Forçar o middleware a reavaliar (vai redirecionar para login)
      router.refresh()

      console.log('Logout successful')

    } catch (err) {
      const authError = handleAuthError(err)
      setError(authError)
      console.error('Logout error:', authError)
      
      // Mesmo com erro, tentar redirecionar para login
      router.push('/login')
    } finally {
      setIsLoading(false)
    }
  }

  return {
    signInWithPassword,
    signUp,
    signOut,
    isLoading,
    error,
    clearError
  }
}