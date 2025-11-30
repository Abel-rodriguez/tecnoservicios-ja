# Módulo Clientes

## Descrição Geral

O módulo de clientes permite gerir todas as informações dos clientes da oficina, incluindo os dados de contacto e o histórico de serviços.

## Descrição Geral ## Visão Principal

### Barra de Ferramentas

#### Botão Novo Cliente

- **Localização**: Canto superior direito
- **Função**: Abre o formulário para registar um novo cliente
- **Permissões**: Disponível para Administradores e Receção

#### Barra de Pesquisa

- **Localização**: Superior, central
- **Funcionalidade**: Pesquisa em tempo real por:

- Nome do Cliente

- Telefone

- E-mail

- Endereço

#### Filtros

- **Estado**: Ativo / Inativo / Todos
- **Ordenar por**:

- Mais recentes

- Nome A-Z

- Nome Z-A

- Mais chamados

### Estatísticas

Painel superior com métricas principais:

- **Total de Clientes**: Número total de clientes registados
- **Clientes Ativos**: Clientes com chamadas ou reparações em curso
- **Novos este mês**: Clientes registados no mês corrente
- **Taxa de Retorno**: Percentagem de clientes recorrentes Clientes

### Lista de Clientes

#### Ficha do Cliente

Cada ficha apresenta:

- **Nome Completo** do cliente
- **Informações de Contacto**:

- Número de Telefone Principal
- **Botões de Ação**:

- Ver Detalhes

- Editar Informação

- Apagar (Apenas para Administradores)

#### Botão Apagar

- **Localização**: Canto superior direito de cada ficha
- **Ícone**: Papeleira (Trash2)
- **Comportamento**:

- Apresenta uma caixa de diálogo de confirmação

- Se o cliente tiver chamados associados, o sistema procura-os e realiza uma eliminação em cascata

- Se não existirem chamados relacionados, os dados do cliente são eliminados

## Criar Novo Cliente

### Formulário de Registo

#### Campos Obrigatórios

1. **Nome** (\*)

- Nome do cliente

- Mínimo de 2 caracteres

- Não são permitidos números

- Máximo de 100 caracteres

2. **Apelido** (\*)

- Apelido do Cliente
- Mínimo de 2 caracteres
- Não são permitidos números
- Máximo de 100 caracteres

3. **Número de Telefone** (\*)

- Número de telefone principal
- Validação automática de formato

#### Campos Opcionais

1. **Número de Telefone Secundário**

- Número de contacto alternativo

## Ver Detalhes do Cliente

### Modal de Detalhes

Apresenta informações completas do cliente:

- Dados pessoais completos
- Informações de contacto
- Data de registo
- Anotações guardadas

## Editar Cliente

### Editar Formulário

1. Clique no botão "Editar" no cartão ou nos dados 2. Modifique os campos necessários
2. Guarde as alterações

### Campos Editáveis

- Todos os campos do formulário de criação
- O número de telefone principal não pode ser deixado em branco

## Apagar Cliente

### Processo de Exclusão

1. Clique no botão de eliminação (canto superior direito)
2. Confirme na caixa de diálogo 3. Cliente eliminado permanentemente

### Exclusão Confirmação

- **Título**: "Apagar cliente?"

- **Descrição**: Explica as consequências da ação
- **Opções**:

- Cancelar (clique com o botão direito do rato)

- Confirmar eliminação (botão eliminar)

## Pesquisa Avançada

### Filtros Disponíveis

### Ordenação

Opções de Ordenação:

- Alfabética (A-Z / Z-A)

- Mais recentes primeiro
- Mais antigos primeiro
- Maior número de bilhetes

## Boas Práticas

### Para Recepcionistas

- ✅ Verificar se o cliente já existe antes de criar um novo
- ✅ Manter as informações de contacto atualizadas

### Para Administradores

- ✅ Verificar periodicamente se existem clientes duplicados
- ✅ Verificar a qualidade dos dados registados

## Dicas

💡 **Pesquisa Rápida**: Utilize a barra de pesquisa em vez de fazer scroll para encontrar clientes

💡 **Atualização**: Peça aos clientes que atualizem as suas informações de contacto a cada visita

## Resolução de Problemas

### Não consigo encontrar um Cliente

- **Causa**: Filtros aplicados ou cliente inativo
- **Solução**: Reveja os filtros e utilize "Mostrar tudo"
