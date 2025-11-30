# Módulo de Auditoria do Sistema

## Descrição Geral

O módulo de Auditoria permite aos administradores visualizar e analisar todas as alterações efetuadas no sistema, proporcionando uma rastreabilidade completa das operações.

## Descrição Geral ## Principais Funcionalidades

### Exibição de Logs

- **Histórico Completo**: Registo de todas as operações (INSERIR, ATUALIZAR, APAGAR)
- **Informações Detalhadas**: Cada registo inclui:

- Data e hora exatas

- Utilizador que realizou a ação

- Tabela afetada

- ID do registo modificado

- Endereço IP do utilizador

- Agente do utilizador do navegador

- Valores anteriores e novos (quando aplicável)

### Filtros Avançados

#### Filtrar por Tabela

Selecione a tabela específica que pretende auditar:

- Clientes
- Aparelhos
- Chamadas
- Reparos
- Entregas
- Estoque
- Usuários
- Configurações

#### Filtrar por Ação

- **INSERIR**: Novos registos criados
- **ATUALIZAR**: Registos modificados
- **EXCLUIR**: Registos eliminados

#### Filtrar por Utilizador

Filtre as ações realizadas por um utilizador específico para auditorias individuais.

#### Filtrar por Data

Defina um intervalo de datas para refinar a pesquisa:

- Data inicial
- Data final

### Estatísticas de Auditoria

O painel superior apresenta:

- **Total de Registos**: Número total de eventos auditados
- **Registos de Hoje**: Acontecimentos ocorridos hoje
- **Inserções**: Número total de registos criados
- **Atualizações**: Número total de modificações
- **Exclusões**: Número total de registos eliminados

### Detalhes do Registo

Ao clicar em "Ver Detalhes" em qualquer registo, são apresentadas as seguintes informações:

#### Informações Gerais

- Tabela Afetada
- Ação Executada
- ID do Registo
- Data e Hora
- Utilizador Responsável
- Endereço IP
- Agente do Utilizador

#### Comparação de Valores

- **Valores Anteriores**: Estado anterior do registo (em atualizações e eliminações)
- **Novos Valores**: Estado atual do registo (em inserções e atualizações)

## Exportação de Dados

### Formatos Disponíveis

- **PDF**: Documento portátil ideal para Impressão e arquivo
- **Excel**: Folha de cálculo para análise avançada

### Opções de Exportação

#### Âmbito

- **Página Atual**: Apenas os registos visíveis na página atual
- **Todos os Dados Filtrados**: Todos os registos que cumprem os filtros aplicados

#### Intervalo de Registos

Defina um intervalo específico de registos a exportar:

- Do registo N
- Ao registo M
- Deixe em branco para exportar todo o intervalo selecionado

#### Colunas Personalizáveis

Selecione quais as colunas a incluir na exportação:

- Data/Hora
- Usuário
- Tabela
- Ação
- ID do Registo
- IP
- Agente do Utilizador
- Valores Anteriores
- Novos Valores

### Processo de Exportação

1.º Clique no botão "Exportar"
2.º Selecione o formato (PDF ou Excel)
3.º Defina o âmbito (página atual ou todos os registos) (filtrados)
4.º Configure o intervalo de registos (opcional)
5.º Selecione as colunas a incluir
6.º Clique em "Exportar" 7. O ficheiro será descarregado automaticamente

## Casos de Uso Comuns

### Auditoria de Segurança

1. Filtrar por utilizador suspeito
   2.º Rever todas as exclusões
   3.º Verificar IPs de acesso
   4.º Exportar o relatório como PDF

### Recuperação de Dados

1. Pesquisar registos excluídos por data
   2.º Visualizar valores anteriores
   3.º Verificar quem realizou a eliminação
   4.º Recriar o registo, se necessário

### Análise de Atividades

1. Filtrar por intervalo de datas
   2.º Agrupar por tipo de ação
2. Identificar padrões de utilização
   4.º Exportar para Excel para análise detalhada

### Conformidade Regulamentar

1. Configurar as exportações periódicas
2. Arquivar registos de auditoria
   3.º Manter evidências de todas as alterações
3. Cumprir as normas de rastreabilidade

## Melhores Práticas

### Revisão Regular

- Rever os logs semanalmente
- Identificar atividades invulgares
- Verificar se apenas os utilizadores autorizados fazem alterações críticas

### Retenção de Dados

- Manter os logs indefinidamente
- Considerar exportações periódicas para um arquivo externo
- Libertar espaço excluindo registos muito antigos (se permitido pelas suas políticas)

### Segurança

- Apenas os administradores têm acesso ao módulo de auditoria
- Os registos de auditoria não podem ser modificados ou eliminados
- Todos os acessos ao módulo são também registados

### Análise de Tendências

- Identificar horários de pico de atividade
- Detetar os utilizadores mais ativos
- Analisar os tipos de operações mais frequentes
- Otimizar os fluxos de trabalho com base nos dados

## Limitações

- Os registos de auditoria não podem ser modificados ou eliminados pelos utilizadores
- O sistema regista automaticamente todas as operações nas tabelas principais
- Algumas alterações internas do sistema podem não ser registadas
- A auditoria não inclui consultas SELECT (apenas alterações de dados)

## Observações Importantes

> ⚠️ **Privacidade**: Os registos de auditoria contêm informação confidencial. Certifique-se de que cumpre as leis de proteção de dados ao exportar ou partilhar estas informações.

> 💡 **Dica**: Utilize filtros combinados para pesquisas mais precisas. Por exemplo: utilizador + tabela + intervalo de datas.

> 🔒 **Segurança**: A auditoria é uma ferramenta fundamental para detetar acessos não autorizados ou alterações maliciosas no sistema.
