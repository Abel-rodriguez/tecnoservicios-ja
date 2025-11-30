# Guia do Utilizador - Tecnoservicos J.A.

Bem-vindo ao guia do utilizador do Sistema de Gestão de Reparações Tecnoservicas J.A.

## Conteúdo

1. Introdução
2. Módulos do Sistema
3. Guias por Módulo
4. Principais Funcionalidades

## Introdução

Este sistema foi concebido para gerir de forma abrangente todas as operações de uma oficina de reparação de eletrodomésticos, desde o registo do cliente até à entrega final do equipamento reparado.

### Funções do Utilizador

O sistema tem três funções principais com diferentes níveis de acesso:

- **Administrador**: Acesso completo a todas as funcionalidades, gestão de utilizadores, configuração do sistema e relatórios avançados
- **Técnico**: Acesso a reparações, atualizações de estado e consultas de informação
- **Rececionista**: Gestão de clientes, criação de chamadas, registo de entregas e consultas de informação básica

## Módulos do Sistema

1. **[Painel de Controlo]** - Painel principal com resumo do estado da oficina
2. **Clientes** - Gestão completa de clientes
3. **Eletródomésticos** - Registo e rastreamento de equipamentos
4. **Chamados** - Sistema de ordens de serviço
5. **Reparações** - Gestão de reparações
6. **Entregas** - Controlo de entregas com sistema de pagamento e crédito
7. **Stock** - Gestão de peças de substituição e stock (em desenvolvimento)
8. **Estatísticas** - Análises e relatórios exportáveis
9. **Configuração** - Configurações do sistema e gestão de utilizadores

## Principais Funcionalidades

### Gestão de Clientes

- Registo completo com informações de contacto
- Pesquisa rápida por nome ou número de telefone
- Exclusão em cascata
- Validação de campos com regras de negócio

### Gestão de Aparelhos

- Registo de equipamentos com informação detalhada
- Vinculação automática com clientes
- Rastreamento de localização e falhas
- Filtragem por cliente, estado e data

### Sistema de Tickets

- Criação de Ordens de Serviço
- Vinculação com cliente e aparelho
- Acompanhamento de estado
- Visualização de detalhes completos

### Gestão de Reparos

- Registo de serviços de reparação
- Vinculação a chamados
- Controlo de custos
- Atualizações de estado
- Filtragem avançada

### Controlo de stock

- Gestão de produtos e categorias
- Controlo básico de stock
- Registo de peças de reposição

### Sistema de entregas

- Registo de entregas com informação do chamado
- Sistema de pagamento com pagamentos parciais
- Cálculo automático de saldo
- Histórico completo de pagamentos

### Estatísticas e relatórios

- Gráficos de reparações mensais e semanais
- Filtros por data e utilizador
- Exportação para PDF, Excel e Word
- Relatórios individuais por utilizador

## Navegação

### Painel de controlo

Utilize o menu lateral esquerdo para aceder aos diferentes módulos. O menu pode ser recolhido para poupar espaço no ecrã.

### Dispositivos móveis

- Aceda ao menu utilizando o botão de menu (☰) no canto superior esquerdo
- Interface adaptativa otimizada para ecrãs tácteis

## Funcionalidades Transversais

### Pesquisa Global

A maioria dos módulos inclui:

- Pesquisa em tempo real
- Múltiplos filtros combináveis
- Classificação personalizável

### Permissões e Segurança

- Controlo de acessos baseado em funções
- Exclusão inteligente com exclusão lógica
- Proteção da integridade dos dados
- Validação de campos de formulário

### Integração entre Módulos

Os módulos estão interligados:

- Clientes → Aparelhos → Ordens de Serviço → Reparações → Entregas
- Todos → Estatísticas e Relatórios

## Recursos Especiais

### Exclusão Lógica Inteligente

O sistema protege a integridade dos dados:

- Se um cliente tiver ordens de serviço, estas não são fisicamente excluídas
- Os registos marcados como "excluídos" não aparecem nas pesquisas normais, mas mantêm as relações
- Protege o histórico de transações

### Sistema de Pagamento em Prestações

Gestão de pagamentos parciais:

- Registo de múltiplas parcelas
- Cálculo automático do saldo
- Histórico completo de pagamentos
- Integridade financeira protegida

### Validação de Formulários

- Campos obrigatórios claramente identificados
- Validação em tempo real
- Mensagens de erro descritivas
- Prevenção de dados inconsistentes

## Dicas Gerais

💡 **Filtros**: Utilize vários filtros combinados para pesquisas mais precisas

💡 **Pesquisa**: A pesquisa é em tempo real; Não é necessário premir Enter

💡 **Atualizações**: Utilize o botão de atualização (🔄) quando necessitar de dados atualizados

💡 **Exportar**: Em Estatísticas, pode exportar dados em vários formatos

💡 **Validação**: Tenha em atenção as mensagens de validação ao preencher formulários

## Resolução de Problemas Gerais

### O sistema está lento

- Atualize a página (F5)
- Limpe a cache do seu browser
- Verifique a sua ligação à Internet

### Não vejo dados recentes

- Utilize o botão de atualização (🔄) no módulo
- Verifique se não existem filtros ativos limitando os resultados

### Erro ao guardar alterações

- Verifique se todos os campos obrigatórios (\*) estão preenchidos
- Analise as mensagens de validação a vermelho
- Certifique-se de que tem permissões para a operação
- Contacte o administrador se o erro persistir

### Não consigo encontrar um registo

- Verifique os filtros aplicados
- O registo pode ter sido eliminado (eliminação lógica)
- Utilize a pesquisa com Termos diferentes

## Suporte

Para suporte técnico ou dúvidas sobre a utilização do sistema:

- Contacte o administrador do sistema
- Consulte este guia para funcionalidades específicas
- Consulte os guias individuais de cada módulo

## Atualizações

Este guia corresponde ao estado atual do sistema e será atualizado à medida que forem adicionadas novas funcionalidades.

**Última atualização**: 28/11/2025
**Versão do sistema**: 1.0.0
