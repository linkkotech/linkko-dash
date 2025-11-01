-- Verificar estrutura atual da tabela profiles
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_schema = 'public' 
AND table_name = 'profiles'
ORDER BY ordinal_position;

-- Verificar se a coluna 'role' existe
SELECT EXISTS (
    SELECT 1
    FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'profiles'
    AND column_name = 'role'
) as role_column_exists;

-- Se a coluna 'role' não existir, adicionar ela
-- (Execute apenas se o resultado acima for false)
-- ALTER TABLE public.profiles 
-- ADD COLUMN IF NOT EXISTS role text DEFAULT 'user' NOT NULL;

-- Verificar se existe algum índice na coluna role
SELECT 
    i.relname as index_name,
    a.attname as column_name
FROM pg_class i
JOIN pg_index ix ON i.oid = ix.indexrelid
JOIN pg_class t ON ix.indrelid = t.oid
JOIN pg_attribute a ON t.oid = a.attrelid AND a.attnum = ANY(ix.indkey)
WHERE t.relname = 'profiles' 
AND a.attname = 'role';

-- Se não houver índice na coluna role, criar um
-- (Opcional - para melhor performance)
-- CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- Verificar dados existentes
SELECT 
    id,
    full_name,
    role,
    created_at
FROM public.profiles
LIMIT 10;