# 🚀 Linkko Dash

Plataforma completa para gestão de workspaces, projetos e equipes. Sistema moderno construído com Next.js 15, Supabase e TypeScript.

## ✨ Funcionalidades

### 🔐 **Autenticação Completa**
- Login/logout com Supabase Auth
- Validação de formulários com React Hook Form + Zod
- Hook `useAuth` personalizado
- Middleware de proteção de rotas
- Redirecionamento automático baseado em roles

### 🏗️ **Arquitetura Moderna**
- **Next.js 15** com App Router
- **Route Groups** para organização (`(auth)`, `(workspaces)`, `(admin)`)
- **TypeScript** em toda a aplicação
- **Tailwind CSS** + **shadcn/ui** para interface
- **Supabase** como backend

### 👥 **Sistema Multi-Role**
- **Super Admin**: Painel administrativo completo
- **Usuários**: Acesso a workspaces específicos
- **Workspace Members**: Gestão via tabela `workspace_members`
- **Onboarding** automático para novos usuários

### ⚡ **Funcionalidades Avançadas**
- **Edge Functions** para automação
- **Database Webhooks** para eventos
- **Middleware inteligente** para roteamento
- **Criação automática** de perfis
- **Layouts responsivos** para todas as áreas

## 🛠️ Stack Tecnológica

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Auth, Edge Functions)
- **Validação**: Zod, React Hook Form
- **Deploy**: Vercel (frontend), Supabase (backend)

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- npm/yarn/pnpm
- Conta no Supabase

### 1. Clone o repositório

```bash
git clone https://github.com/linkkotech/linkko-dash.git
cd linkko-dash
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp .env.example .env.local
```

Edite `.env.local` com suas credenciais do Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=sua-url-do-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 4. Configure o banco de dados
Execute os scripts SQL no dashboard do Supabase:
1. `database_check.sql` - Verificar estrutura
2. `update_profiles_schema.sql` - Atualizar se necessário

### 5. Configure a Supabase CLI (opcional)
```bash
npx supabase login
npx supabase link --project-ref seu-project-ref
```

### 6. Inicie o servidor
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
linkko-dash/
├── src/
│   ├── app/
│   │   ├── (auth)/           # Páginas de autenticação
│   │   ├── (workspaces)/     # Área do cliente
│   │   ├── (admin)/          # Painel administrativo
│   │   ├── layout.tsx        # Layout raiz
│   │   └── page.tsx          # Página inicial
│   ├── components/
│   │   ├── ui/               # Componentes shadcn/ui
│   │   ├── admin/            # Componentes do admin
│   │   └── workspace/        # Componentes do workspace
│   ├── hooks/
│   │   └── useAuth.ts        # Hook de autenticação
│   ├── lib/
│   │   ├── supabase/         # Clientes Supabase
│   │   └── utils.ts          # Utilitários
│   └── middleware.ts         # Middleware de proteção
├── supabase/
│   ├── functions/            # Edge Functions
│   └── config.toml           # Configuração do Supabase
└── *.sql                     # Scripts de banco
  ```

## 🚀 Deploy e Produção

### Deploy no Vercel

1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy automático a cada push na main

### Edge Functions

As Edge Functions estão em `supabase/functions/`. Para deploy:

```bash
supabase functions deploy create-profile-on-signup
```

## 📚 Documentação da API

### Hooks Principais

#### useAuth
Hook principal para autenticação com estado global e métodos:
- `signInWithPassword(email, password)`
- `signUp(email, password, fullName)`  
- `signOut()`
- `user` - usuário atual
- `loading` - estado de carregamento

### Middleware
Proteção automática de rotas baseada em:
- Status de autenticação
- Roles de usuário (admin, member)
- Membros de workspace

## 🤝 Contribuição

1. Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

Para suporte e dúvidas:
- Abra uma issue no GitHub
- Consulte a documentação do Supabase
- Verifique os logs do console para debugging


Or using npx:

```bash
npx supabase bootstrap
```

The bootstrap command will guide you through the process of setting up a Supabase project using one of the [starter](https://github.com/supabase-community/supabase-samples/blob/main/samples.json) templates.

## Docs

Command & config reference can be found [here](https://supabase.com/docs/reference/cli/about).

## Breaking changes

We follow semantic versioning for changes that directly impact CLI commands, flags, and configurations.

However, due to dependencies on other service images, we cannot guarantee that schema migrations, seed.sql, and generated types will always work for the same CLI major version. If you need such guarantees, we encourage you to pin a specific version of CLI in package.json.

## Developing

To run from source:

```sh
# Go >= 1.22
go run . help
```
