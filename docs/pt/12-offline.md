# Modo Offline

## Descrição Geral

O Modo Offline permite continuar a utilizar o sistema quando a ligação à internet está instável ou indisponível. Os dados são armazenados localmente e sincronizados automaticamente quando a ligação é restabelecida.

## Principais Características

### Armazenamento Local

- Os dados são guardados no browser do dispositivo
- Funciona offline
- Sincronização automática ao voltar a ligar
- Cache inteligente de dados acedidos frequentemente

### Indicadores de Estado

- **Ícone verde**: Ligado - Sincronização ativa
- **Ícone laranja**: Offline - A funcionar localmente
- **Ícone vermelho com número**: Alterações pendentes de sincronização

### Banner de Informação

Ao funcionar offline, verá um banner amarelo na parte superior indicando:

- Estado da conexão
- Número de alterações pendentes
- Botão para forçar a sincronização manual

## Funcionalidades Disponíveis Offline

### Operações de Leitura (Sempre Disponíveis)

- Visualizar clientes
- Visualizar chamados
- Consultar reparações
- Visualizar entregas
- Visualizar stock
- Consultar equipamentos

### Operações de Gravação (De acordo com a Configuração)

#### Modo de Leitura (Padrão)

- Nenhuma modificação permitida
- Apenas visualização de informações
- Ideal para revisão no local
- Sem risco de Conflitos

#### Modo de Leitura/Gravação

> ⚠️ **Apenas os administradores podem activar esta opção**

Permite:

- Criar novos registos
- Modificar registos existentes
- Apagar registos
- Todas as operações são guardadas localmente

## Definições do Modo Offline

### Aceder às Configurações

1. Aceda a **Definições** (menu lateral)
2. Clique no separador **Offline**
3. Verá as opções de configuração

## Sincronização de Dados

### Sincronização Automática

O sistema sincroniza-se automaticamente quando:

- Uma ligação à internet é detectada
- Passaram 5 minutos desde a última tentativa
- O utilizador navega entre páginas
- O aplicativo é aberto

### Sincronização Manual

1. Clique no botão de sincronização (no banner offline)
2. Ou aceda a **Definições > Offline**
3. Clique em "Sincronizar Agora" 4. Aguarde a confirmação da conclusão da sincronização

### Prioridade de Sincronização

1. **Criações**: Primeiro os novos registos
2. **Atualizações**: De seguida, as modificações
3. **Exclusões**: Por último, os registos excluídos

## Resolução de Conflitos

### O que é um conflito?

Isto ocorre quando:

- Você modifica um registo offline
- Outro utilizador modifica o mesmo registo online
- Ambas as alterações chegam ao servidor

### Detecção de Conflitos

O sistema irá alertá-lo quando detetar:

- Alterações simultâneas no mesmo registo
- Exclusões de registos modificados
- Modificações de registos excluídos

### Resolução de Conflitos Manualmente

Quando a caixa de diálogo de conflito for apresentada:

1. **Reveja ambas as versões**:

- **Versão Local**: As suas alterações offline

- **Versão do Servidor**: As alterações do outro utilizador

2. **Selecione uma opção**:

- **Manter Local**: Sobrescreve as alterações do servidor com as suas

- **Manter Servidor**: Elimina as suas alterações, mantendo as alterações do servidor

- **Revisão Manual**: Combina ambas as alterações (quando possível)

3. **Confirme a resolução**

4. O registo é sincronizado com a versão escolhida

> 💡 **Dica**: Em caso de dúvida, contacte o outro utilizador utilizador antes de resolver o conflito.

## Gestão de Cache

### Visualizar o Estado do Cache

Em **Definições > Offline**:

- **Espaço Utilizado**: Quantidade de armazenamento utilizada
- **Registos Armazenados**: Quantidade de dados em cache
- **Última Sincronização**: Quando foi efetuada a última atualização

### Limpar Cache

#### Limpeza Seletiva

1. Aceda a **Definições > Offline**
2. Selecione o módulo que pretende limpar
3. Clique em "Limpar cache do módulo"
4. Confirme a ação

#### Limpeza Completa

1. Aceda a **Definições > Offline**
2. Clique em "Limpar toda a cache" 3. **AVISO**: As alterações não sincronizadas serão perdidas
3. Confirme digitando "LIMPAR"

> ⚠️ **CRÍTICO**: Antes de limpar, certifique-se de que todas as alterações estão sincronizadas.

### Atualizar Cache

Obriga o download de dados atualizados do servidor:

1. Clique em "Atualizar Cache"
2. O sistema descarrega os dados mais recentes
3. O cache local é sobrescrito (sem perder as alterações pendentes)

## Casos de Uso Comuns

### Técnico de Campo

**Cenário**: Realização de reparações sem acesso à internet

1. **Antes de sair**:

- Ative o modo offline

- Ative "Permitir modificações offline"

- Sincronize os dados mais recentes

- Verifique se tem os chamados do dia

2. **Em campo**:

- Verifique as informações do cliente

- Registe os reparos

- Atualize os estados

- Faça anotações

3. **Ao regressar**:

- Ligue-se ao Wi-Fi

- Sincronizar automaticamente

- Verifique se tudo foi sincronizado

- Resolva quaisquer conflitos que possam surgir

### Rececionista com Internet Instável

**Cenário**: Atendimento ao cliente com ligação intermitente

1. Ative o modo offline em "Apenas leitura"
2. Verifique as informações do cliente e os chamados
3. Quando for necessário criar/editar, aguarde a ligação
4. Ou ative temporariamente as modificações offline

### Zona Rural sem Cobertura

**Cenário**: Filial numa área sem internet fidedigna

1. **Configuração Inicial**:

- Ative o modo offline completo
- Ative as modificações offline
- Configure limites elevados (300-500 registos)
- Ative todos os módulos necessários

2. **Uso Diário**:

- Trabalhe normalmente
- O sistema guarda tudo localmente
- Ao final do dia, ligue-se à internet
- Sincronize todas as alterações

3. **Manutenção**:

- Sincronizar pelo menos uma vez por dia
- Limpe a cache semanalmente
- Verifique o espaço de armazenamento

## Boas Práticas

### Preparação

1. **Antes de Ficar Offline**:

- Sincronizar todas as alterações

- Atualizar a cache com os dados mais recentes

- Verificar se possui todos os dados necessários

- Testar brevemente o acesso offline

2. **Planeamento**:

- Identificar quais os módulos que precisará

- Ativar apenas o necessário

- Configurar limites adequados

- Documentar a sua configuração

### Durante a utilização offline

1. **Criar registos completos**:

- Preencher todos os campos possíveis

- Evitar referências a dados não descarregados

- Fazer anotações detalhadas

2. **Gerir alterações**:

- Limitar as modificações a registos críticos

- Evitar editar os mesmos logs que os outros utilizadores

- Documentar alterações importantes

3. **Monitorizar o estado**:

- Verificar quantas alterações estão pendentes

- Verificar o espaço disponível

- Tentar sincronizar sempre que possível

### Durante a sincronização

1. **Preparação**:

- Ligar a uma rede Wi-Fi estável

- Fechar outras aplicações que consomem muitos recursos
- Aguardar pacientemente durante a sincronização

2. **Verificação**:

- Confirme se o contador chegou a zero

- Verifique se todos os registos foram sincronizados

- Procurar mensagens de erro

3. **Resolução de Problemas**:

- Se houver conflitos, resolva-os imediatamente

- Se a sincronização falhar, tente novamente

- Contacte o suporte se os erros persistirem

## Limitações Conhecidas

### Recursos Não Disponíveis Offline

- Auditoria do Sistema
- Estatísticas em Tempo Real
- Exportação de Dados
- Gestão de Usuários
- Configuração do Sistema
- Pesquisas Complexas com Junções

### Limitações Técnicas

- **Armazenamento**: Máximo de 500 registos por módulo
- **Tamanho**: Depende do browser (geralmente 5 a 50 MB)

### Considerações sobre o Desempenho

- Mais registos = maior tempo de carregamento inicial
- A sincronização pode demorar vários minutos
- O browser pode ficar lento com muitos dados

## Resolução de Problemas

### Sincronização Não Funciona

1. Verifique a sua ligação à Internet
2. Feche e Reabra a aplicação
3. Tente a sincronização manual
4. Verifique a consola do navegador em busca de erros
5. Contacte o suporte se o problema persistir

### Conflitos Recorrentes

1. Coordene os horários de trabalho com a sua equipa
2. Defina quem edita que registos
3. Sincronize com mais frequência
4. Considere trabalhar no modo de leitura

### Espaço Insuficiente

1. Limpe a cache de módulos não utilizados
2. Reduza os limites de registo
3. Desative os módulos desnecessários
4. Limpe os dados do navegador (tenha cuidado com as alterações pendentes)

### Perda de Dados

1. **Antes de limpar a cache:** Sincronize tudo
2. **Não feche o browser** durante a sincronização
3. **Faça cópias de segurança** dos dados críticos
4. **Exporte relatórios importantes** regularmente

## Observações Importantes

> 💡 **Desempenho:** O modo offline funciona melhor em dispositivos modernos com uma ampla capacidade de armazenamento.

⚠️ **Segurança:** Os dados offline são armazenados no browser. Utilize a palavra-passe do seu dispositivo e não partilhe a sua sessão.

🔒 **Privacidade**: Os dados offline permanecem no seu dispositivo até que os apague ou limpe a cache.

🚀 **Produtividade**: O modo offline aumenta a velocidade de carregamento utilizando dados locais, mesmo com uma boa ligação.

📱 **Dispositivos Móveis**: O modo offline é especialmente útil em tablets e smartphones para trabalho de campo.
