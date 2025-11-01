// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from '@supabase/supabase-js'

console.log("Create Profile on Signup Function Started!")

interface WebhookPayload {
  type: string
  table: string
  record: {
    id: string
    email: string
    raw_user_meta_data: {
      full_name?: string
      avatar_url?: string
    }
  }
  schema: string
  old_record: null | any
}

Deno.serve(async (req: Request) => {
  try {
    // Verificar se é uma requisição POST
    if (req.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { 
          status: 405, 
          headers: { "Content-Type": "application/json" } 
        }
      )
    }

    // Extrair dados do webhook
    const payload: WebhookPayload = await req.json()
    console.log('Webhook payload received:', payload)

    // Verificar se é um evento INSERT na tabela users
    if (payload.type !== 'INSERT' || payload.table !== 'users') {
      console.log('Ignoring non-INSERT or non-users event')
      return new Response(
        JSON.stringify({ status: 'ignored' }),
        { headers: { "Content-Type": "application/json" } }
      )
    }

    // Criar cliente admin do Supabase
    const supabaseUrl = Deno.env.get('PROJECT_URL')!
    const supabaseServiceKey = Deno.env.get('SERVICE_ROLE_KEY')!
    
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

    // Extrair dados do usuário
    const { id, email, raw_user_meta_data } = payload.record
    const fullName = raw_user_meta_data?.full_name || email.split('@')[0]
    const avatarUrl = raw_user_meta_data?.avatar_url || null

    console.log(`Creating profile for user: ${id} (${email})`)

    // Inserir na tabela profiles
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .insert([
        {
          id: id,
          full_name: fullName,
          avatar_url: avatarUrl,
          role: 'user', // Role padrão para novos usuários
          updated_at: new Date().toISOString()
        }
      ])

    if (error) {
      console.error('Error creating profile:', error)
      return new Response(
        JSON.stringify({ error: 'Failed to create profile', details: error }),
        { 
          status: 500, 
          headers: { "Content-Type": "application/json" } 
        }
      )
    }

    console.log('Profile created successfully:', data)
    
    return new Response(
      JSON.stringify({ 
        status: 'success', 
        message: 'Profile created successfully',
        profile: data 
      }),
      { headers: { "Content-Type": "application/json" } }
    )

  } catch (error) {
    console.error('Unexpected error:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
      { 
        status: 500, 
        headers: { "Content-Type": "application/json" } 
      }
    )
  }
})
