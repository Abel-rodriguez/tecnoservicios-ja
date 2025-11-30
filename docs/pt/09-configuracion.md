# Módulo de Configuração

## Descrição Geral

Permite personalizar o sistema de acordo com as necessidades da oficina e gerir utilizadores e permissões.

## Secções de Configurações

### O Meu Perfil

Informações Pessoais do Utilizador Atual:

- **Dados Pessoais**:

- Nome
- Sobrenome
- Nome de Utilizador
- E-mail
- Função Atribuída

- **Alterar Palavra-passe**:

- Palavra-chave Atual (obrigatório)
- Nova Senha
- Confirmar Nova Palavra-chave
- Validação de Segurança

### Preferências do Utilizador

Personalizar a Experiência:

#### Tema

- **Tema do Sistema**:

- Claro
- Escuro
- Padrão do Sistema

#### Idioma

- **Idioma da Interface**:

- Espanhol (padrão)

- Inglês
- Português
- Francês

#### Configurações Visuais

- Guardar automático de preferências
- Aplicação imediata das alterações
- Sincronização entre dispositivos

### Informação da Empresa (Apenas para Administradores)

Detalhes da Oficina:

- **Nome da Empresa**
- **Morada**
- **Telefone para Contacto**
- **Empresa** E-mail\*\*

### Definições WhatsApp (Apenas para Administradores)

Integração de Mensagens:

- **API WhatsApp**:

- Token de Acesso
- Número de Telefone Comercial
- ID da Aplicação

- **Modelos de Mensagem**:

- Mensagem de Login de Equipamento
- Notificação de Reparação Concluída
- Lembrete de Entrega
- Pedido de Pagamento

- **Definições de Envio**:

- Ativar/Desativar Notificações Automáticas

- Número de Envios Permitidos

- Tipos de Notificação Ativados

### Gestão de Utilizadores (Apenas para Administradores)

Gestão Completa de Utilizadores do Sistema:

#### Criar Novo Utilizador

1. Clique em "Novo Utilizador"
2. Formulário de Criação:

- **Nome** (\*): Nome do utilizador

- **Apelido** (\*): Apelido do utilizador

- **Nome de Utilizador** (\*): Para efetuar o login

- **E-mail** (\*): Endereço de e-mail

- **Password** (\*): Password inicial

- **Função** (\*): Selecione a função

- Administrador

- Técnico

- Recepcionista

3. Guardar utilizador

#### Lista de Utilizadores

Tabela com todos os utilizadores registados, exibindo:

- Nome completo
- Nome de utilizador
- E-mail
- Função atribuída
- Estado (Ativo/Inativo)
- Data de criação
- Ações disponíveis

#### Editar Utilizador

- Modificar informações pessoais
- Alterar função atribuída
- Atualizar e-mail
- Redefinir palavra-passe

#### Apagar Utilizador

- Confirmação necessária

## Gestão de Funções

### Administrador

Acesso total:

- Gestão de usuários
- Configuração global do sistema
- Acesso a todos os módulos
- Relatórios avançados
- Exportação de dados
- Modificação de configuração
- Exclusão de registos

### Técnico

Acesso técnico:

- Gestão de reparos
- Atualização de estado
- Registo de serviços concluídos
- Consulta de stock
- Utilização de peças de reposição
- Visualização de chamados atribuídos
- Acesso limitado às definições

### Recepção

Acesso operacional:

- Gestão de clientes
- Criação de chamados
- Registo de entregas
- Reparações Consulta
- Registo básico de pagamentos
- Visualização de informação

## Boas Práticas

### Para Administradores

- ✅ Reveja os utilizadores regularmente
- ✅ Atribuir funções com base nas tarefas reais
- ✅ Altere as palavras-passe periodicamente
- ✅ Mantenha as informações da empresa atualizadas
- ✅ Configure as notificações do WhatsApp adequadamente
- ✅ Reveja as permissões dos utilizadores com frequência

### Para Todos os Utilizadores

- ✅ Utilize palavras-passe fortes
- ✅ Não partilhe credenciais
- ✅ Saia da conta quando terminar
- ✅ Mantenha as informações pessoais atualizadas
- ✅ Comunique problemas de segurança

## Dicas

💡 **Funções**: Atribuir a função mínima necessária para cada tarefa

💡 **Permissões**: Reveja e atualize as permissões ao alterar funções

💡 **Configuração**: Documente as alterações de configuração importantes

## Resolução de Problemas

### Não consigo aceder às configurações

- **Causa**: Permissões Insuficientes
- **Solução**: Apenas o administrador tem acesso total às definições

### Erro na alteração da password

- **Causa**: A palavra-passe atual está incorreta ou a nova palavra-passe não cumpre os requisitos
- **Solução**: Verifique a palavra-passe atual e os requisitos de segurança

### Definições do WhatsApp não funcionam

- **Causa**: Token inválido ou configuração incorreta
- **Solução**: Verifique as credenciais e definições da API
