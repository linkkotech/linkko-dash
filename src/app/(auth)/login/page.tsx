'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuth } from '@/hooks/useAuth'
import { Loader2 } from 'lucide-react'

// Schema de validação com Zod
const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email é obrigatório')
    .email('Digite um email válido'),
  password: z
    .string()
    .min(1, 'Senha é obrigatória')
    .min(6, 'Senha deve ter pelo menos 6 caracteres')
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginPage() {
  const { signInWithPassword, isLoading, error, clearError } = useAuth()

  // Configurar React Hook Form com Zod
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setFocus
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur'
  })

  // Focar no campo de email ao carregar a página
  useEffect(() => {
    setFocus('email')
  }, [setFocus])

  // Limpar erros quando o usuário começar a digitar
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError()
      }, 5000) // Limpar erro após 5 segundos
      
      return () => clearTimeout(timer)
    }
  }, [error, clearError])

  const onSubmit = async (data: LoginFormData) => {
    try {
      await signInWithPassword(data.email, data.password)
      // O redirecionamento será feito automaticamente pelo middleware
      // após o router.refresh() no useAuth
    } catch (err) {
      // Erro já é tratado pelo useAuth
      console.error('Login error:', err)
    }
  }

  const isFormLoading = isLoading || isSubmitting

  return (
    <Card className="w-full border-0 shadow-none">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Fazer Login
        </CardTitle>
        <CardDescription>
          Digite suas credenciais para acessar sua conta
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              {...register('email')}
              disabled={isFormLoading}
              className={errors.email ? 'border-red-500 focus:ring-red-500' : ''}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register('password')}
              disabled={isFormLoading}
              className={errors.password ? 'border-red-500 focus:ring-red-500' : ''}
            />
            {errors.password && (
              <p className="text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>
          
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          )}
          
          <Button 
            type="submit" 
            className="w-full"
            disabled={isFormLoading}
          >
            {isFormLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isFormLoading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>
      </CardContent>
      
      <CardFooter className="flex flex-col space-y-4">
        <div className="text-sm text-center text-gray-600">
          <Link 
            href="/forgot-password" 
            className="hover:text-blue-600 underline-offset-4 hover:underline"
          >
            Esqueceu sua senha?
          </Link>
        </div>
        
        <div className="text-sm text-center text-gray-600">
          Não tem uma conta?{' '}
          <Link 
            href="/register" 
            className="text-blue-600 hover:text-blue-800 underline-offset-4 hover:underline"
          >
            Cadastre-se
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}