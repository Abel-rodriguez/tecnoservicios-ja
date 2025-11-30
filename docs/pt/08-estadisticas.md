# Módulo de Estatísticas e Relatórios

## Descrição Geral

O módulo de estatísticas fornece uma análise visual abrangente do desempenho do workshop através de gráficos interativos, métricas e exportação de relatórios em diversos formatos.

## Visão Principal

### Filtros Avançados

#### Secção de Filtros

Painel expansível com opções de filtragem:

**Seleção de Período**:

- Mês atual (padrão)
- Últimos 12 meses (seleção individual)
- Período personalizado (intervalo de datas)

**Filtrar por Utilizador**:

- Exibir todos os utilizadores
- Filtrar por utilizador específico
- Apresenta o nome completo do utilizador

**Botão Aplicar Filtros**:

- Atualiza todos os gráficos e métricas
- Apresenta o período ativo e os filtros

### Painéis de Estatísticas

#### Cartões de Resumo (4 principais)

1. **Total de Reparações**

- Número total no período

- Crescimento percentual mensal

2. **Receita Total**

- Soma dos reparos concluídos

- Estimativa baseada em custos

3. **Total de Clientes**

- Clientes registados no período

- Novos vs. Recorrentes

4. **Taxa de Conclusão**

- Percentagem Número de reparações concluídas

- Indicador de eficiência

## Guias de Análise

### Guia: Geral

#### Gráfico de Reparações Mensais (Gráfico de Barras)

- Exibição dos últimos 7 meses
- Três séries de dados:

- Total de reparações

- Concluídos

- Cancelados
- Interativo com dicas

#### Gráfico de Atividades Semanais (Gráfico de Linhas)

- Últimos 7 dias
- Exibe:

- Reparos iniciados

- Reparações concluídas
- Comparação diária

#### Distribuição por Tipo de Equipamento (Gráfico de Pizza)

- 5 principais tipos de eletrodomésticos
- Percentagens do total
- Cores diferenciadas
- Clique para detalhes

### Guia: Por Cliente

Análise específica por cliente:

- Clientes com o maior número de serviços
- Valor médio do ticket por cliente
- Clientes frequentes vs. ocasionais Ocasional
- Distribuição geográfica (se aplicável)

### Guia: Por Técnico

Desempenho Individual:

- Reparações por técnico
- Tempo médio de atendimento
- Taxa de conclusão individual
- Eficiência comparativa

### Separador: Financeiro

Análise de Receita:

- Receita por período
- Custo médio de reparação
- Distribuição da receita por tipo de serviço
- Projeção de receita

## Sistema de Exportação

### Secção Geral de Exportação

#### Tipos de Dados Exportáveis

1. **Tipos de Chamado**

- ID, cliente, número de identificação, data

- Utilizador que criou o chamado

- Observações do chamado

2. **Reparações**

- ID, cliente, dispositivo

- Modelo, problema reparado

- Datas de início e de fim

- Estado atual

3. **Entregas**

- ID, cliente, data de entrega

- Utilizador que entregou o artigo

- Valor pago
- Observações da entrega

4. **Clientes**

- ID, nome, número de registo

- Números de telefone de contacto

- Utilizador registado

- Data de registo

#### Formatos de Exportação

- **PDF**: Documento imprimível com tabelas formatadas
- **Excel**: Ficheiro . xlsx com dados tabelados
- **Word**: Documento . docx editável

#### Processo de Exportação

1. Selecione o tipo de dados
2. Escolha o formato de exportação
3. Os dados exportados respeitam os filtros aplicados (período, utilizador)
4. Clique em "Exportar"
5. Download automático do ficheiro
6. O nome do ficheiro inclui a data e o tipo

### Secção de Relatórios por Utilizador

Painel especializado para análise da atividade individual:

#### Tipos de Relatório

1. **Chamados por Utilizador**

- Todos os chamados criados por um utilizador específico
- Inclui informação do cliente
- Apresenta o nome de utilizador

2. **Reparações por Utilizador**

- Detalhes do reparo criado

- Cliente e data do serviço

- Custos associados

3. **Entregas por Utilizador**

- Entregas realizadas pelo utilizador

- Valores recebidos

- Datas de entrega

#### Filtros Específicos para Relatórios de Utilizador

- **Selecionar Utilizador**: Lista de todos os utilizadores ativos
- **Data** Intervalo\*\*: Período personalizado

- Data de início

- Data de fim
- **Tipo de relatório**: Lista suspensa com opções
- **Formato**: PDF, Excel ou Word

#### Utilizar o relatório do utilizador

1. Expanda a secção "Relatórios por utilizador"
2. Selecione um utilizador específico
3. Escolha o tipo de relatório
4. Defina o intervalo de datas (opcional)
5. Selecione o formato de exportação
6. Clique em "Gerar relatório"
7. O ficheiro será descarregado com:

- Nome do utilizador no nome do ficheiro

- Período incluído

- Dados filtrados especificamente

## Gráficos Detalhados

### Recursos dos Gráficos

Todos os gráficos são interativos e oferecem:

- **Dicas de Ferramentas**: Informação apresentada ao passar o rato
- **Legendas**: Explicação das cores e séries
- **Responsivo**: Adapta-se ao tamanho do ecrã
- **Animações**: Transições suaves ao carregar
- **Cores Diferentes**: Palete profissional

### Gráfico de Barras (Reparações Mensais)

- Eixo X: Meses
- Eixo Y: Número de reparações
- Barras agrupadas por categoria
- Grelha para facilitar a leitura

### Gráfico de Linhas (Atividade Semanal)

- Eixo X: Dias da semana
- Eixo Y: Quantidade
- Linhas suaves
- Marcadores para cada dia

### Gráfico de Pizza (Distribuição de Equipamento)

- Segmentos proporcionais
- Rótulos com percentagens
- Cores vibrantes e diferenciadas
- Legenda lateral

### Gráfico de Área (Receita)

- Visualização de tendência
- Área sombreada sob a curva
- Comparação de períodos

## Filtragem dinâmica

### Atualização em tempo real

- Os filtros afetam:

- Todos os cartões de resumo

- Todos os gráficos

- Dados disponíveis para exportação

### Persistência dos filtros

- Os filtros são mantidos ao alternar entre os separadores
- Os filtros são repostos apenas após serem apagados explicitamente
- Indicador visual de filtros ativos

## Visualização para dispositivos móveis

### Adaptação responsiva

Em dispositivos móveis:

- **Cartões de estatísticas**: Visualização em coluna única
- **Gráficos**: Tamanho otimizado para ecrãs pequenos
- **Tabelas**: Deslocação horizontal ativada
- **Filtros**: Painel recolhível para poupar espaço
- **Exportar**: Botões adaptados à largura do ecrã

### Componente MobileStatsView

Visualização especializada para dispositivos móveis com:

- Navegação simplificada por separadores
- Gráficos compactos e legíveis
- Acesso rápido às funções principais

## Formatos de ficheiro exportados

### PDF

- **Título**: Tipo de relatório e Período
- **Tabela**: Dados formatados com arestas
- **Rodapé**: Data de geração e número de página
- **Tipo de letra**: Arial ou similar, tamanho legível

### Excel

- **Folha de cálculo 1**: Dados tabelados
- **Cabeçalhos**: Negrito
- **Formatação**: Datas e números introduzidos corretamente
- **Larguras**: Colunas ajustadas automaticamente
- **Filtros**: Ativados na primeira linha

### Palavra

- **Tabela**: Bordas visíveis
- **Formatação**: Profissional e limpa
- **Estilos**: Consistentes em todo o documento

## Melhores Práticas

### Para Administradores

- ✅ Rever as estatísticas semanalmente
- ✅ Comparar períodos semelhantes para análise de tendências
- ✅ Exportar relatórios mensais para arquivo
- ✅ Analisar o desempenho por técnico regularmente
- ✅ Identificar os tipos de equipamentos mais comuns
- ✅ Utilizar os dados para a tomada de decisões

### Para Relatórios Geração

- ✅ Defina claramente o período de análise
- ✅ Aplique filtros antes de exportar
- ✅ Verifique se os dados exportados estão corretos
- ✅ Nomeie os ficheiros de forma descritiva
- ✅ Arquive os relatórios mensalmente

## Dicas

💡 **Período**: Utilize o "Mês Atual" para o acompanhamento diário e o "Personalizado" para análises específicas

💡 **Exportar**: Exportar para Excel para análises adicionais em folhas de cálculo

💡 **Filtros**: Combine filtros de período e de utilizador para avaliações de desempenho

💡 **Comparação**: Utilize gráficos mensais para identificar tendências sazonais

💡 **Relatórios por Utilizador**: Útil para avaliações de desempenho da equipa e cálculo de comissões

## Resolução de Problemas

### Os gráficos não apresentam dados

- **Causa**: Não existem dados no período selecionado
- **Solução**: Expandir o intervalo de datas ou alternar para "Todos"

### Erro de exportação

- **Causa**: Dados vazios ou filtros demasiado restritivos
- **Solução**: Verifique se existem dados com os filtros atuais

### O relatório por utilizador está vazio

- **Causa**: O utilizador não registou qualquer atividade no período
- **Solução**: Verifique o intervalo de datas ou selecione um utilizador diferente

### Os números não correspondem ao esperado

- **Causa**: Os filtros ativos estão a limitar os dados
- **Solução**: Reveja os filtros aplicados na parte superior
