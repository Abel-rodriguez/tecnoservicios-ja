# Módulo de Entrega

## Descrição Geral

O módulo de entrega gere a devolução de equipamentos reparados aos clientes, incluindo o controlo de pagamentos e créditos.

## Descrição Geral ## Visão Principal

### Barra de Ferramentas

#### Botão Nova Entrega

- **Localização**: Canto superior direito
- **Função**: Abre o formulário para registar uma nova entrega
- **Permissões**: Disponível para Administradores e Receção

#### Pesquisa

- Pesquisa em tempo real por:

- Nome do cliente

- Número do comprovativo

- Eletrodoméstico

#### Filtros

- **Ordenar por**:

- Mais recentes primeiro (padrão)

- Mais antigos primeiro

- Por cliente (A-Z)

- Por número de comprovativo
- **Estado do pagamento**:

- Todas as entregas

- Parcialmente pagas

- Totalmente pagas

### Estatísticas do Painel

Três cartões com métricas principais:

- **Total de Entregas**: Número total de entregas registadas
- **Total Recebido**: Soma dos valores pagos
- **Entregas de Hoje**: Eletrodomésticos entregues hoje

### Lista de Entregas

#### Cartão de Entrega

Cada Exibição do cartão:

- **Número do Ticket** associado à entrega
- **Cliente**: Nome e número de telefone
- **Eletródoméstico**: Tipo entregue
- **Data de Entrega**: Data de entrega
- **Valor Pago**: Pagamento total ou parcial
- **Estado do Pagamento**: Selo que indica se o pagamento foi total ou parcial
- **Responsável pela Entrega**: Quem efetuou a entrega
- **Botões de Ação**:

- Ver detalhes

- Gerir pagamentos (caso exista saldo devedor)

- Apagar (Apenas administradores)

## Criar Nova Entrega

### Formulário de Registo

#### Passo 1: Selecionar Ticket

1. Pesquisar tickets ativos
2. Exibir tickets com reparações concluídas
3. Visualizar informações do cliente
4. Lista de eletrodomésticos no ticket

#### Passo 2: Selecionar Eletrodoméstico

1. Lista de eletrodomésticos associados ao ticket
2. Exibir se já foram entregues e registados
3. Selecionar o equipamento a entregar

#### Passo 3: Entrega Detalhes

1. **Valor Pago** (\*)

- Campo numérico

- Valor recebido no momento da entrega

- Pode ser total ou parcial

#### Passo 4: Confirmação

- Botão "Registar Entrega"

## Ver Detalhes da Entrega

### Modo Detalhes Completos

#### Informações Gerais

- **Ticket Associado**: Número e data
- **Cliente**: Nome completo e informação de contacto
- **Eletródoméstico**: Tipo, marca, modelo
- **Data de Entrega**: Data de entrega
- **Entregue por**: Utilizador que efetuou a entrega

#### Estado do Pagamento

- **Custo Total**: Soma de todas as reparações do equipamento
- **Valor Pago**: Total de prestações + pagamento inicial
- **Saldo Devedor**: Diferença a pagar
- **Estado do Pagamento**: Pago na totalidade ou Com saldo em dívida

#### Histórico de Pagamentos

Lista de todos os pagamentos efetuados:

- Data e hora do pagamento
- Valor do pagamento
- Utilizador que efetuou a entrega Registado
- Observações sobre o pagamento

#### Ações disponíveis

- **Gerir pagamentos**: Adicionar novos pagamentos parciais

## Gestão de pagamentos

### Opções de pagamento

Abre a partir dos detalhes da entrega, exibindo:

#### Resumo do saldo

Três colunas com:

- **Custo total**: Soma das reparações
- **Valor pago**: Total de pagamentos
- **Saldo em dívida**: Valor em dívida

Selo indicando:

- ✅ Pago na totalidade (verde)
- ⚠️ Pagamento em curso (amarelo)

### Registar novo pagamento

Formulário disponível se existir saldo devedor:

1. **Valor do Pagamento** (\*)

- Campo numérico

- Mínimo: 0,01 €

- Máximo: Saldo em dívida

- Apresenta o valor máximo permitido

2. **Observações sobre o Pagamento** (opcional)

- Observações
- Método de pagamento

- Referências

3. **Botões**:

- Cancelar

- Registar Pagamento

### Histórico de Pagamentos

Lista cronológica que mostra:

- Valor de cada pagamento com um ícone de cifrão (US$)
- ​​Data e hora exatas do registo
- Utilizador que registou o pagamento
- Observações guardadas (se houver)

### Comportamento Automático

- Quando um pagamento é registado, o saldo é atualizado
- Se o pagamento completar o valor total, o indicador passa para "Pago Totalmente"
- O formulário é ocultado quando o pagamento é concluído
- Os pagamentos não podem ser eliminados ou editados (integridade financeira)

## Pesquisa e Filtros

### Pesquisa por Texto

Encontre entregas por:

- Nome do Cliente
- Número do Comprovativo
- Tipo de Aparelho

### Filtrar por Estado de Pagamento

- **Todas**: Visualizar todas as entregas

- **Parcialmente Pago**: Apresentar apenas as entregas com saldo pendente
- **Totalmente Pago**: Apresentar apenas as entregas totalmente pagas

### Ordenação

- **Mais recentes primeiro** (padrão)
- **Mais antigas primeiro**
- **Por Cliente** (por ordem alfabética)
- **Por Número de Comprovativo** (por ordem decrescente)

## Apagar Entrega

### Considerações Importantes

**Processo de Exclusão**:

1. Apenas os administradores podem excluir
2. Confirmação necessária através de diálogo
3. O aparelho regressa ao seu estado inicial

### Diálogo de Confirmação

- Apresenta informações da entrega
- Explica as consequências
- Opções: Cancelar / Confirmar

## Estatísticas

### Total de Entregas

- Contador de entregas registadas com base nos filtros aplicados
- Atualiza dinamicamente com pesquisas e filtros

### Total Recebido

- Soma de todos os valores pagos
- Inclui pagamentos iniciais e Pagamento em prestações
- Calculado em tempo real

### Entregas de hoje

- Contador de entregas realizadas hoje
- Útil para monitorização diária

## Boas Práticas

### Para Recepcionistas

- ✅ Verificar a identidade do destinatário antes da entrega
- ✅ Explicar a garantia do serviço
- ✅ Registar o pagamento inicial ao criar a entrega

### Para Administradores

- ✅ Rever regularmente as entregas com saldos em aberto
- ✅ Acompanhar os pagamentos em atraso
- ✅ Verificar se todas as parcelas foram registadas
- ✅ Analisar o tempo entre a reparação e a entrega

## Dicas

💡 **Pagamentos**: Registe sempre o pagamento inicial ou o depósito ao criar a entrega.

💡 **Pagamentos fraccionados**: Utilize o sistema de pagamento fraccionado para pagamentos parciais; é mais fiável do que o pagamento em dinheiro.

💡 **Acompanhamento**: Reveja diariamente as entregas com saldos em aberto.

💡 **Observações**: Documente quaisquer observações sobre o equipamento ou a entrega.

## Resolução de problemas

### Não consigo criar uma entrega

- **Causa**: O chamado não tem qualquer reparação concluída.

- **Solução**: Conclua primeiro as reparações associadas ao chamado.

### O eletrodoméstico não está a aparecer.

- **Causa**: Já possui uma entrega registada.

- **Solução**: Encontre a entrega existente na lista.

### Erro ao registar um pagamento

- **Causa**: O valor excede o saldo em dívida.

- **Solução**: Verifique o valor máximo permitido apresentado no formulário.
