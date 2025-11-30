# Guia de Instalação - Tecnoservicios J.A.

Este guia irá ajudá-lo a instalar e configurar o sistema de gestão de reparações Tecnoservicios J.A. do zero.

## Índice
- [Pré-requisitos](#pré-requisitos)
- [1. Configuração do Supabase](#1-configuração-do-supabase)
- [2. Instalação do Banco de Dados](#2-instalação-do-banco-de-dados)
- [3. Implantação no Netlify](#3-implantação-no-netlify)
- [4. Configuração do Domínio Personalizado](#4-configuração-do-domínio-personalizado)
- [5. Primeiros Passos](#5-primeiros-passos)

---

## Pré-requisitos

Antes de começar, certifique-se de ter:

- Uma conta GitHub (gratuita)
- Uma conta Supabase (gratuita)
- Uma conta Netlify (gratuita)
- (Opcional) Um domínio personalizado se desejar usar sua própria URL

---

## 1. Configuração do Supabase

### 1.1 Criar um Projeto no Supabase

1. Vá para [supabase.com](https://supabase.com) e faça login
2. Clique em **"New Project"**
3. Preencha os detalhes:
   - **Name**: `tecnoservicios-ja` (ou o nome que preferir)
   - **Database Password**: Salve esta senha em um local seguro
   - **Region**: Selecione a região mais próxima de seus usuários
   - **Pricing Plan**: O plano gratuito é suficiente para começar
4. Clique em **"Create new project"** e aguarde 2-3 minutos

### 1.2 Obter as Credenciais

Assim que o projeto for criado:

1. Vá para **Settings** → **API** no menu lateral
2. Copie e salve estes valores:
   - **Project URL**: `https://seuprojeto.supabase.co`
   - **anon public key**: Uma chave longa começando com `eyJ...`
   - **service_role key**: Outra chave longa (mantenha em segredo!)

---

## 2. Instalação do Banco de Dados

### 2.1 Executar o Script de Exportação

O projeto inclui um script SQL completo em `supabase/export/database_export.sql` que cria toda a estrutura necessária.

1. No seu projeto Supabase, vá para **SQL Editor**
2. Clique em **"New Query"**
3. Copie o conteúdo completo do arquivo `database_export.sql` do projeto
4. Cole no editor SQL do Supabase
5. Clique em **"Run"** (pode levar 1-2 minutos)
6. Verifique se não há erros no console

### 2.2 Verificar a Instalação

1. Vá para **Table Editor** no Supabase
2. Você deve ver todas estas tabelas:
   - `profiles` - Perfis de usuário
   - `cliente` - Clientes
   - `electrodomesticos` - Equipamentos
   - `ticket` - Tickets de serviço
   - `reparacion` - Reparações
   - `reparacion_detalle` - Detalhes de reparação
   - `entregas` - Entregas completas
   - `productos_inventario` - Inventário
   - E mais...

### 2.3 Criar o Usuário Administrador Inicial

O script já inclui um usuário admin padrão:
- **Email**: `admin@tecnoservicios.com`
- **Usuário**: `admin_ja`

Para acessar, você precisa configurar a autenticação:

1. Vá para **Authentication** → **Email Templates** no Supabase
2. Personalize os modelos de email (opcional)
3. Vá para **Authentication** → **Users**
4. Clique em **"Invite User"**
5. Digite o email do administrador
6. O usuário receberá um email para definir sua senha

### 2.4 Configurar Row Level Security (RLS)

O script já configura as políticas RLS automaticamente. Para verificar:

1. Vá para **Authentication** → **Policies**
2. Verifique se cada tabela tem políticas ativas
3. As políticas são projetadas para três funções:
   - **admin**: Acesso completo
   - **tecnico**: Acesso a funções técnicas
   - **recepcion**: Acesso à gestão básica

---

## 3. Implantação no Netlify

### 3.1 Conectar o Repositório

1. Vá para [netlify.com](https://netlify.com) e faça login
2. Clique em **"Add new site"** → **"Import an existing project"**
3. Selecione **GitHub** e autorize o Netlify
4. Procure seu repositório `tecnoservicios-ja`
5. Clique no repositório para selecioná-lo

### 3.2 Configurar as Variáveis de Ambiente

Na configuração do site:

1. Vá para **Site settings** → **Environment variables**
2. Clique em **"Add a variable"** e adicione:

```
VITE_SUPABASE_URL=https://seuprojeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_anon_key_aqui
```

⚠️ **Importante**: Substitua os valores pelos que você copiou do Supabase no passo 1.2

### 3.3 Configurar o Build

Na configuração de build:

- **Base directory**: (deixar vazio)
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: (deixar vazio)

### 3.4 Implantar

1. Clique em **"Deploy site"**
2. O Netlify começará a construir seu site (leva 2-5 minutos)
3. Quando completo, você verá um link como: `https://random-name-123456.netlify.app`

### 3.5 Verificar a Implantação

1. Clique no link do seu site
2. Você deve ver a página de login
3. Tente fazer login com o usuário admin que você criou
4. Se houver problemas, verifique os logs em **Deploys** → **Deploy log**

---

## 4. Configuração do Domínio Personalizado

### 4.1 Configurar o Domínio no Netlify

Se você tem seu próprio domínio (exemplo: `minhaempresa.com`):

1. No seu site Netlify, vá para **Domain settings**
2. Clique em **"Add custom domain"**
3. Digite seu domínio: `minhaempresa.com`
4. O Netlify mostrará os registros DNS necessários

### 4.2 Configurar os Registros DNS

No painel do seu provedor de domínios (GoDaddy, Namecheap, etc.):

1. Encontre a seção **DNS** ou **DNS Management**
2. Adicione um registro **A** com estes valores:
   - **Type**: A
   - **Name**: @ (ou deixar vazio)
   - **Value**: O IP que o Netlify forneceu
   - **TTL**: 3600 (ou automático)

3. Para o subdomínio www, adicione um registro **CNAME**:
   - **Type**: CNAME
   - **Name**: www
   - **Value**: `seu-site.netlify.app`
   - **TTL**: 3600

### 4.3 Aguardar a Propagação

1. As mudanças DNS podem levar de 24 a 48 horas
2. Você pode verificar em [whatsmydns.net](https://www.whatsmydns.net/)
3. O Netlify configurará automaticamente o certificado SSL (HTTPS)

### 4.4 Configurar HTTPS

1. Vá para **Domain settings** → **HTTPS**
2. O Netlify ativará automaticamente **Let's Encrypt certificate**
3. Aguarde alguns minutos e seu site terá HTTPS

---

## 5. Primeiros Passos

### 5.1 Primeiro Login

1. Vá para seu domínio (exemplo: `https://minhaempresa.com`)
2. Digite as credenciais do admin:
   - **Usuário**: `admin_ja`
   - **Senha**: A que você configurou ao criar o usuário
3. Você deve ver o Dashboard principal

### 5.2 Configurar a Empresa

1. Vá para **Configuração** → **Empresa**
2. Preencha os dados:
   - Nome da empresa
   - CNPJ
   - Endereço
   - Telefone
   - Email de contato
3. Salve as alterações

### 5.3 Criar Usuários Adicionais

1. Vá para **Configuração** → **Usuários**
2. Clique em **"Novo Usuário"**
3. Preencha os dados:
   - Nome e Sobrenome
   - Email
   - Usuário
   - Função (admin/tecnico/recepcion)
4. O usuário receberá um email para definir sua senha

### 5.4 Configurar o Inventário (Opcional)

Se você usará o módulo de inventário:

1. Vá para **Inventário** → **Categorias**
2. Crie categorias para seus produtos (ex: "Peças", "Ferramentas")
3. Vá para **Inventário** → **Novo Produto**
4. Adicione seus produtos iniciais

### 5.5 Configurar Estados de Reparação

O sistema já inclui estados predefinidos:
- Pendente
- Em Diagnóstico
- Aguardando Peça
- Em Processo
- Reparado
- Pronto para Entrega
- Irreparável

Você pode personalizá-los no banco de dados se necessário.

---

## Solução de Problemas Comuns

### Erro de conexão com Supabase

**Sintoma**: "Failed to fetch" ou erros de rede

**Solução**:
1. Verifique se as variáveis de ambiente estão corretas
2. Certifique-se de que o projeto Supabase está ativo
3. Verifique se a URL inclui `https://` no início

### Erro de autenticação

**Sintoma**: Não consegue fazer login

**Solução**:
1. Verifique se o usuário existe em Supabase → Authentication → Users
2. Certifique-se de que o email está verificado
3. Verifique as políticas RLS nas tabelas `profiles` e `usuarios`

### Erros de permissões

**Sintoma**: "Permission denied" ou "RLS policy violation"

**Solução**:
1. Verifique se o usuário tem a função correta na tabela `profiles`
2. Verifique as políticas RLS na tabela específica
3. Certifique-se de que `auth.uid()` corresponde ao usuário logado

### O site não carrega após a implantação

**Sintoma**: Página em branco ou erro 404

**Solução**:
1. Verifique os logs de build no Netlify
2. Verifique se o comando de build está correto (`npm run build`)
3. Certifique-se de que o diretório de publicação é `dist`
4. Verifique se todas as dependências estão instaladas

---

## Atualizações Futuras

Para atualizar o sistema quando novas versões estiverem disponíveis:

1. **Pull do repositório**: Obtenha as últimas mudanças do código
2. **Push para GitHub**: Envie as mudanças para seu repositório
3. **Netlify Auto-Deploy**: O Netlify detectará e implantará automaticamente
4. **Migrações de BD**: Se houver mudanças no banco de dados, execute os scripts SQL no Supabase

---

## Recursos Adicionais

- [Documentação do Supabase](https://supabase.com/docs)
- [Documentação do Netlify](https://docs.netlify.com)
- [Guia do PostgreSQL](https://www.postgresql.org/docs/)
- [Comunidade Supabase no Discord](https://discord.supabase.com)

---

## Suporte

Se você tiver problemas durante a instalação:

1. Revise este guia cuidadosamente
2. Consulte a documentação das outras seções
3. Entre em contato com a equipe de desenvolvimento

Bem-vindo ao Tecnoservicios J.A.! 🎉
