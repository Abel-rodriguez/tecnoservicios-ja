# Módulo de Reparação

## Descrição Geral

O módulo de reparação gere o trabalho técnico realizado em cada dispositivo. Uma reparação está sempre associada a uma chamada e inclui o diagnóstico, o trabalho realizado, as peças utilizadas e os custos.

## Visão Principal

### Barra de Ferramentas

#### Botão Novo Reparo

- **Localização**: Canto superior direito
- **Função**: Inicia o processo de criação de uma nova reparação
- **Permissões**: Administradores e Técnicos

#### Pesquisa

- Por número do chamado associado
- Por cliente
- Por tipo de aparelho
- Por estado do reparo

### Lista de Reparações

#### Ficha de Reparação

Cada ficha apresenta:

**Cabeçalho**:

- **Estado da reparação** com indicador colorido
- **Data de início**

**Informações do Equipamento**:

- Tipo de aparelho com ícone
- Marca e modelo
- Localização na oficina

**Informações do Cliente**:

- Nome do proprietário
- Telefone para contacto

**Detalhes Técnicos**:

- Diagnóstico (resumo)
- Técnico responsável com avatar
- Progresso visual (barra de progresso)

**Custos**:

- Mão de obra
- Peças
- Total

**Ações**:

- Visualizar detalhes completos
- Editar reparação
- Adicionar peças
- Marcar como concluído
- Apagar

## Criar Novo Reparo

### Passo 1: Selecionar Chamado

**A partir de um Chamado Existente**

1. Clique em "Novo Reparo"
2. Pesquise e selecione o chamado
3. Visualize as informações do equipamento
4. Continue para o formulário

### Passo 2: Diagnóstico

1. **Diagnóstico Técnico** (\*)

- Campo de texto grande

- Descreva o problema identificado

- Causa raiz da avaria

- Estado dos principais componentes

- Máximo de 1000 caracteres

2. **Peças Necessárias**

- Pesquisa em stock

- Lista de peças necessárias

- Verificar disponibilidade

- Custo estimado

### Passo 3: Orçamento

1. **Custo da Mão-de-Obra** (\*)

- Campo numérico

- Baseado em taxas standard ou personalizadas

- Pode incluir horas estimadas

2. **Custo das Peças de Substituição**

- Cálculo automático a partir do stock

- Editável se existirem preços especiais

- Custo total das peças

### Passo 4: Confirmação

- Resumo completo da reparação
- Verificar custos
- Iniciar reparação

## Visualizar detalhes da reparação

### Modo Detalhes Completos

#### Separador: Informações Gerais

**Secção do chamado associada**:

- Número do chamado
- Cliente
- Data de entrada do equipamento

**Secção do equipamento**:

- Tipo, marca e modelo
- Localização

### Atualizações automáticas de estado

O sistema altera automaticamente o estado em determinados eventos:

- Ao entrar no módulo: → "Em diagnóstico"
- Ao adicionar diagnóstico e custos: → "Orçamento"
- Ao marcar todos os trabalhos como concluídos: → "Reparado"

## Editar reparação

## Apagar reparação

1. Confirmação necessária
2. Exclusão permanente; O aparelho volta ao seu estado inicial.
3. Registo de auditoria

## Gestão de peças de reposição

### Adicionar peça de substituição do stock

1. Nos detalhes da reparação: "Adicionar peça de substituição"
2. Campo de pesquisa:

- Por código

- Por nome

- Por categoria

3. Selecione a peça de substituição
4. Especifique a quantidade
5. Verifique a disponibilidade em stock
6. Confirme a adição

### Peça de Substituição Indisponível

Se a peça de substituição não estiver em stock:

1. Selecione "Adicionar Peça de Substituição Externa"
   2.º Formulário rápido:

- Nome da peça de substituição

- Fornecedor

- Custo

- Quantidade

3. Não afeta o stock interno
4. Registado como "Externo"

## Teste e Verificação

### Antes de Marcar como Concluído

Lista de verificação:

- ☑️ Todo o trabalho registado
- ☑️ Peças de substituição documentadas
- ☑️ Equipamento testado e a funcionar
- ☑️ Limpeza realizada

### Processo de Teste

1. Realizar testes funcionais
   2.º Verificar se o problema original foi resolvido
   3.º Testar todas as funções do equipamento
2. Documentar os resultados
   5.º Adicionar fotos dos testes
   6.º Marcar como "Reparado"

## Boas Práticas

### Para Técnicos

- ✅ Documentar o diagnóstico detalhadamente
- ✅ Registar as atividades em tempo real
- ✅ Verificar a qualidade antes da conclusão
- ✅ Testar todas as funções do equipamento
- ✅ Limpar o equipamento antes da entrega

### Para Administradores

- ✅ Equilibrar a carga de trabalho
- ✅ Verificar custos em relação ao orçamento
- ✅ Analisar as peças de substituição mais utilizadas
- ✅ Monitorizar as solicitações de garantia
- ✅ Avaliar a satisfação do cliente

### Para Receção

- ✅ Comunicar o estado ao cliente regularmente
- ✅ Notificar quando é necessária a aprovação do custo
- ✅ Notificar quando estiver pronto para entrega
- ✅ Explicar a garantia no momento da entrega

## Dicas

💡 **Diagnóstico**: Dedique tempo a um diagnóstico completo para evitar surpresas

💡 **Comunicação**: Mantenha o cliente informado sobre o progresso

💡 **Peças de Substituição**: Verifique a disponibilidade antes das datas prometidas

💡 **Testes**: Teste minuciosamente antes de marcar como concluído

💡 **Garantia**: Seja claro sobre o que A garantia cobre

## Resolução de problemas

### Não consigo adicionar uma peça de substituição

- Verifique se a peça de substituição está em stock
- Confirme a disponibilidade em stock
- Se for externa, utilize a opção correspondente

### Marcar erro como concluído

- Verifique a lista de verificação
- Certifique-se de que registou os diagnósticos e as tarefas
- Confirme se existe pelo menos uma peça de substituição ou atividade
