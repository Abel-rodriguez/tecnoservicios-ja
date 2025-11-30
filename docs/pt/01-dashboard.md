# Painel de Controlo - Painel Principal

## Descrição Geral

O Painel de Controlo é a página principal do sistema, fornecendo uma visão geral rápida do estado atual da oficina de reparação.

## Descrição Geral ## Componentes do Painel de Controlo

### 1. Cartões de Estado

Na parte superior do painel de controlo encontrará quatro cartões com estatísticas importantes:

#### Reparações Pendentes

- Número total de reparações em curso
- Indicador visual com um ícone de relógio
- Mostra as reparações que ainda não foram concluídas

#### Reparações Concluídas

- Número de reparações concluídas
- Indicador visual com um ícone de visto
- Reparações com data de conclusão

#### Clientes Ativos

- Número total de clientes registados no sistema
- Indicador visual com um ícone de utilizador
- Inclui todos os clientes com serviços

#### Reparações Atrasadas

- Equipamentos que necessitam de atenção imediata
- Indicador visual com um ícone de alerta
- Marca as reparações que exigem acompanhamento urgente

### 2. Calendário Interativo

Sistema de calendário mensal com gestão de eventos e feriados:

#### Recursos do Calendário

- **Visão Mensal**: Navegue entre meses utilizando as setas
- **Seleção de Dias**: Clique em "Ver os seus eventos" Em qualquer dia
- **Indicadores Visuais**:

- Ponto azul: Dias com eventos pessoais

- Ponto vermelho: Feriados

- Dia destacado: Dia selecionado

#### Gestão de Eventos

- **Adicionar Eventos**: Clique no botão "+" junto ao dia selecionado

- **Campos do Evento**:

- Título (obrigatório)

- Horário (opcional)

- Descrição (opcional)

- **Apagar Eventos**: Clique no botão X junto ao evento

#### Feriados Automáticos

- Detecção automática de países com base no fuso horário

- Carregamento de feriados nacionais a partir de uma API externa (Nager.Date)

- Sincronização com a base de dados local
- Identificação de feriados nacionais e bancários
- Apresenta o indicativo do país detectado (ex.: VE, US, ES)

### 3. Ações Rápidas

Botões de atalho para funções comuns:

- **Novo Reparo**: Abre o formulário para registar um Novo Reparo
- **Novo Cliente**: Redirecciona para o módulo de clientes para registo

### 4. Reparações Recentes

Lista dos reparos registados mais recentes:

- Informação básica para cada reparação (cliente, equipamento, estado)
- Indicador visual de estado
- Botão para visualizar os detalhes completos no módulo de reparações
- Link direto para visualizar todos os reparos

### 5. Entregas Recentes

Lista das entregas agendadas mais recentes:

- Data de entrega
- Cliente e equipamento
- Estado da entrega
- Botão para aceder ao módulo completo de entregas

## Controlos de Atualização

### Botão Atualizar

- Localizado na secção superior
- Atualiza todos os dados do painel
- Limpa a cache de consultas, se necessário

### Tratamento de Erros

- Limpa as mensagens de erro quando existem problemas no carregamento de dados
- Opção para tentar carregar novamente automaticamente
- Botão para limpar a cache em caso de problemas persistentes

## Internacionalização

O sistema suporta vários idiomas:

- Espanhol (es)
- Inglês (pt)
- Francês (fr)
- Português (pt)

Todos os calendários, eventos, O texto de feriados é traduzido automaticamente de acordo com o idioma selecionado.

## Navegação

### No Painel de Controlo

- Clique nos cartões de estado para filtrar por categoria
- Botões de ação rápida para criar novos registos
- Lista de reparações recentes com acesso direto aos detalhes
- Acesso rápido ao módulo completo a partir de cada secção

## Versão para Dispositivos Móveis

Em dispositivos móveis:

- Cartões empilhados na vertical para melhor visualização
- Calendário adaptado para ecrãs sensíveis ao toque
- Ações rápidas otimizadas para dispositivos móveis
- Listas com scroll otimizado
- Navegação simplificada
