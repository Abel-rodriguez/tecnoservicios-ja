# Módulo de Eletrodomésticos

## Descrição Geral

Gere o registo e o rastreamento de todos os eletrodomésticos pertencentes aos clientes da oficina.

## Descrição Geral ## Visão Principal

### Barra de Ferramentas

#### Pesquisa

- Pesquisa em tempo real por:

- Nome do aparelho

- Localização

- Nome do cliente

- Modelo

#### Filtros disponíveis

- **Por estado**: Com defeito / Sem defeitos / Todos
- **Por data**: Hoje / Esta semana / Este mês / Todos
- **Ordenar por**:

- Nome A-Z / Z-A

- Data mais recente / Data mais antiga

- Cliente

Defeitos primeiro

#### Botão Atualizar

- Atualiza a lista de aparelhos
- Apresenta uma mensagem de confirmação

### Estatísticas

Painel com métricas principais:

- **Total de aparelhos**: Aparelhos registados
- **Com defeito**: Aparelhos com problemas reportados
- **Em funcionamento**: Aparelhos sem defeitos reportados
- **Novos este mês**: Aparelhos registados este mês

### Lista de equipamentos

#### Cartão do aparelho

Cada cartão apresenta:

- **Tipo de Aparelho**
- **Marca e Modelo**

- **Informações do Proprietário**:

- Nome do Cliente

- Telefone para Contacto
- **Estado Atual**:

- Indicador de Estado

- Localização
- **Botões de Ação**:

- Ver Detalhes

- Editar Informação

- Apagar (Apenas Administradores)

## Ver Detalhes do Aparelho

### Modal de Detalhes

Exibe:

- Todas as informações técnicas do aparelho
- Informação do Proprietário
- Estado Atual e Localização
- Data de Registo

## Editar Aparelho

### Formulário de Edição

1. Clique em "Editar" no cartão ou na página de detalhes 2. Modifique os campos necessários
2. Atualize a localização, se alterada
3. Guarde as alterações

### Campos Editáveis

- Todas as informações técnicas
- Estado e Localização
- **Não Editável**: Proprietário/Cliente

## Apagar Aparelho

### Processar Exclusão

#### Verificação Automática

O sistema verifica:

- Existem chamados associados?

- Há alguma obra em curso?

#### Caso 1: Sem Dependências

- Exclusão completa do registo
- Confirmação necessária

#### Caso 2: Com chamadas/reparações

- Apaga apenas as informações guardadas para esse equipamento

### Diálogo de Confirmação

Exibe:

- Tipo e modelo do equipamento
- Proprietário
- Aviso sobre o histórico associado
- Botões: Cancelar / Confirmar

## Gestão de Localização

## Pesquisa Avançada

### Por Tipo de Equipamento

Filtrar por categorias específicas

### Por Cliente

- Visualizar todos os equipamentos de um cliente específico

### Por Estado

- **Na Oficina**: Equipamento atualmente em serviço
- **Entregue**: Equipamento que saiu da oficina

## Boas Práticas

### Para Receção

- ✅ Registe todos os detalhes do equipamento quando o receber
- ✅ Anote todos os acessórios que acompanham o equipamento
- ✅ Atribuir um local claro na Oficina

### Para Técnicos

- ✅ Documente os problemas Encontrado
- ✅ Atualizar o estado do equipamento durante a reparação

### Para Administradores

- ✅ Manter o catálogo de tipos de equipamento atualizado
- ✅ Apagar registos obsoletos

## Dicas

💡 **Localização**: Utilize um sistema de localização consistente na oficina

💡 **Acessórios**: Enumere todos os acessórios que acompanham o equipamento

## Resolução de Problemas

### Não consigo encontrar um aparelho

- Verifique os filtros aplicados
- Pesquisar por cliente/proprietário
- Selecione "Todos", incluindo os artigos entregues
