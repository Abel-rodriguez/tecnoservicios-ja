# Módulo de Tickets (Ordens de Serviço)

## Descrição Geral

O módulo de tickets é o núcleo do sistema de gestão. Um ticket representa uma ordem de serviço completa, desde o momento em que o cliente abandona o equipamento até que este seja devolvido reparado.

## Visão Principal

### Barra de Ferramentas

#### Botão Novo Chamado

- **Localização**: Canto superior direito
- **Função**: Abre o formulário para criar uma nova ordem de serviço
- **Permissões**: Administradores e Receção

#### Pesquisa Rápida

- **Por Número de Chamado**: Pesquisa exata
- **Por Cliente**: Nome ou número de telefone
- **Por Equipamento**: Tipo, marca ou modelo
- **Por Estado**: Filtrar pelo estado atual

### Lista de Chamados

#### Cartão do Chamado (Visualização Melhorada)

Cada cartão apresenta:

**Cabeçalho**:

- **Número de Chamado**: Identificador único no formato #XXXX
- **Estado**: Selo com cor de acordo com o estado
- **Data de Criação**: DD/MM/AAAA

**Informações do Cliente**:

- Nome completo
- Número de telefone de contacto

**Informações do Equipamento**:

- Tipo de aparelho com ícone
- Marca e modelo
- Localização

**Detalhes do Serviço**:

- Problema Reportado

**Estado do Pagamento**:

- Valor Total
- Pagamentos Efetuados
- Saldo Devedor
- Indicador de Estado do Pagamento

**Ações Rápidas**:

- Visualizar Detalhes Completos
- Apagar (Apenas Administrador)

## Criar Novo Ticket

### Assistente de Criação (Passo a Passo)

#### Passo 1: Selecionar Cliente

**Opção A: Cliente Existente**

1. Campo de pesquisa com preenchimento automático 2. Introduza o nome ou número de telefone 3. Selecione na lista de sugestões 4. As informações do cliente são carregadas automaticamente

**Opção B: Novo Cliente**

1. Clique em "Criar novo cliente" 2. Mini formulário integrado:

- Nome (\*)
- Apelido (\*)
- Número de Telefone (\*)

3. Guarde e continue

#### Passo 2: Aparelhos

**Opção A: Equipamento de Cliente Existente**

1. Lista de equipamentos selecionados do cliente
2. Selecione um ou mais itens de equipamento
3. Clique em "Adicionar ao chamado"

**Opção B: Novo equipamento**

1. Clique em "Registar novo equipamento"
2. Formulário rápido:

- Tipo de aparelho (\*)
- Modelo (\*)

3. Adicionar ao chamado

**Gerir vários aparelhos**:

- Adicione vários aparelhos ao mesmo chamado
- Indique um problema específico para cada aparelho
- Atribua uma localização numa oficina diferente

#### Passo 3: Detalhes do serviço

1. **Problema reportado** (\*)

- Campo de texto grande
- Descreva o problema em pormenor

- O que o cliente está a relatar

- Máximo de 500 caracteres

2. **Localização**

- Facilita a localização do equipamento

Botões:

- **Voltar**: Editar informação

- **Guardar**: Criar o chamado

- **Guardar e criar reparação**: Continuar para o módulo de reparações

### Após criar o chamado

Opções disponíveis:

1. **Visualizar chamada criada**: Ir para Detalhes
2. **Criar outro ticket**: Continuar o registo

## Ver Detalhes do Chamado

### Modo Detalhes Completos

#### Separador: Informações Gerais

**Secção de Cliente**:

- Nome Completo
- Números de Telefone para Contacto

**Secção do Equipamento**:

Para cada aparelho:

- Tipo, Marca e Modelo
- Problema Específico Relatado
- Localização

**Secção de Estado do Chamado**:

- Estado Atual (Cor)
- Data de Criação

#### Separador: Reparos

Lista de todos os reparos associados:

- Estado de cada reparação
- Técnico Responsável
- Diagnóstico
- Trabalho Realizado
- Peças Utilizadas
- Custos Individuais
- Datas de Início e Fim

#### Separador: Pagamentos e Créditos

**Resumo Financeiro**:

- Custo Total da Reparação
- Créditos Efetuados
- Saldo Devedor
- Data de Vencimento

## Pesquisa Avançada e Filtros

### Filtros Combinados

Combine vários filtros:

- Estado + Data
- Técnico + Prioridade
- Cliente + Pagamento de Estado
- Data + Estado + Técnico

### Ordenação

- Mais recente primeiro
- Por prioridade
- Por data de entrega (próxima primeiro)
- Por valor (do maior para o menor)
- Por dias na oficina

## Boas Práticas

### Para Recepcionistas

- ✅ Descrever o problema reportado em detalhe
- ✅ Explicar o processo e os prazos estimados
- ✅ Informar o cliente sobre quaisquer alterações importantes

### Para Técnicos

- ✅ Atualizar o estado do chamado regularmente
- ✅ Comunicar de imediato a necessidade de peças de substituição
- ✅ Testar o equipamento antes de o marcar como "Reparado"

### Para Administradores

- ✅ Acompanhar os chamados com pagamentos pendentes
- ✅ Analisar os tempos de serviço por tipo de equipamento
- ✅ Distribuir a carga de trabalho pelos membros do Suporte Técnico
- ✅ Manter a comunicação com os clientes sobre os chamados atrasados

## Dicas

💡 **Comunicação**: Manter o cliente informado sobre o progresso

💡 **Acompanhamento**: Analise diariamente os chamados próximos da data de entrega

## Resolução de Problemas

### Não consigo criar um chamado

- Verifique se selecionou um cliente
- Certifique-se de que tem pelo menos um aparelho
- Preencher todos os campos obrigatórios (\*)

### O estado do chamado não muda

- Verifique as permissões do utilizador
- Alguns estados exigem a conclusão de ações anteriores
- Consulte o administrador

### Não consigo encontrar um chamado

- Utilize a pesquisa por número exato
- Verifique os filtros aplicados
- O chamado pode estar com o estado "Entregue"
- Verifique em "Todos" sem filtros
