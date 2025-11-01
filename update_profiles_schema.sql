-- Script para atualizar a estrutura da tabela profiles
-- Execute apenas as partes necessárias após verificar o resultado de database_check.sql

-- 1. Adicionar coluna 'role' se não existir
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS role text DEFAULT 'user' NOT NULL;

-- 2. Atualizar perfis existentes que não têm role definido
UPDATE public.profiles 
SET role = 'user' 
WHERE role IS NULL OR role = '';

-- 3. Criar índice para melhor performance (opcional)
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- 4. Adicionar constraint para garantir que role seja apenas 'user' ou 'superadmin'
ALTER TABLE public.profiles 
ADD CONSTRAINT check_role_valid 
CHECK (role IN ('user', 'superadmin'));

-- 5. Verificar estrutura final
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_schema = 'public' 
AND table_name = 'profiles'
ORDER BY ordinal_position;