# PRD — Painel de despesas

## 1. Visão geral

Implementar um painel simples para cadastrar e acompanhar despesas. A aplicação deve permitir adicionar despesas, visualizar todas as despesas da sessão e consultar os totais gerais e por categoria.

O produto prioriza simplicidade, facilidade de compreensão do código e uma interface confortável em tema escuro. Os dados existem somente enquanto a aplicação está aberta: não haverá persistência.

## 2. Escopo do MVP

### Incluído

- Cadastro de uma despesa com título, valor e categoria.
- Exibição de todas as despesas cadastradas na sessão.
- Exibição da soma de todas as despesas.
- Exibição do total acumulado para cada categoria fixa.
- Interface em tema escuro, sem uso de preto absoluto.

### Não incluído

- Persistência local, em servidor ou em banco de dados.
- Edição ou remoção de despesas.
- Categorias personalizadas.
- Autenticação ou múltiplos usuários.

## 3. Requisitos funcionais

### RF-01 — Cadastrar despesa

- A interface deve apresentar um formulário para adicionar uma despesa.
- O formulário deve solicitar:
  - **Título**: texto descritivo da despesa.
  - **Valor**: número positivo.
  - **Categoria**: uma das categorias fixas definidas neste documento.
- Ao enviar um formulário válido, a despesa deve ser adicionada ao estado em memória e aparecer na lista.
- Após o cadastro, os totais geral e por categoria devem refletir a nova despesa.
- Campos obrigatórios inválidos ou ausentes não devem gerar uma despesa; a interface deve informar que o formulário precisa ser corrigido.

### RF-02 — Listar despesas

- Abaixo do formulário deve ser exibida a lista de todas as despesas cadastradas na sessão.
- Cada item deve apresentar, no mínimo, título, valor e categoria.
- A lista deve atualizar imediatamente após um cadastro.
- Antes do primeiro cadastro, deve ser apresentado um estado vazio com orientação para adicionar uma despesa.

### RF-03 — Resumir despesas

- Uma barra lateral à esquerda deve apresentar:
  - A soma dos valores de todas as despesas.
  - O total de cada categoria fixa.
- Os totais por categoria devem incluir todas as despesas atribuídas àquela categoria.
- Categorias sem despesas devem continuar visíveis com total igual a zero.
- Com a lista vazia, o total geral e os totais por categoria devem ser zero.

### RF-04 — Categorias

As categorias são fixas e devem ser usadas tanto no formulário quanto nos totais:

- alimento
- transporte
- laser
- saude
- outros

## 4. Requisitos técnicos

- Usar Vite e TypeScript sem framework de interface.
- Declarar diretamente no HTML toda a estrutura semântica da página, incluindo o formulário, a barra lateral, os resumos, a lista e o estado vazio.
- Manter no HTML um `<template>` para a estrutura de cada despesa, caso necessário para criar itens dinamicamente.
- Usar TypeScript para registrar eventos, validar entradas, manipular o estado em memória, calcular totais e atualizar os elementos existentes da interface.
- Não montar a página nem inserir grandes blocos de marcação no `#app` por meio de TypeScript, strings HTML ou `innerHTML`. Para novos itens da lista, clonar o `<template>` declarado no HTML e preencher seus elementos com os dados.
- Usar CSS simples para a apresentação visual.
- Manter os tipos TypeScript em `src/types.ts`.
- Modelar uma despesa com:
  - `id: string`
  - `titulo: string`
  - `valor: number`
  - `categoria: Categoria`
- Definir `Categoria` como um tipo que restrinja os valores às categorias fixas.
- Gerar um identificador único para cada despesa criada.
- Manter os dados somente em memória; recarregar a página inicia uma sessão vazia.
- Registrar e tratar eventos de interface no TypeScript. Não usar manipuladores inline no HTML.
- Separar responsabilidades de forma simples e legível, evitando abstrações desnecessárias.
- Atualizar lista e resumos a partir do mesmo estado de despesas para manter os valores consistentes.

## 5. Requisitos visuais e de interação

- Usar tema escuro em toda a aplicação, evitando `#000000` como fundo.
- Organizar a página com uma barra lateral à esquerda para os resumos.
- Na área principal, posicionar o formulário de nova despesa acima da lista de despesas.
- Distinguir visualmente formulário, resumo, itens da lista e estado vazio usando superfícies, bordas e espaçamento adequados à paleta escura.
- Garantir contraste suficiente entre texto, fundos e controles.
- Usar rótulos visíveis e associados aos campos do formulário; indicar campos inválidos de forma compreensível.
- Apresentar valores monetários formatados de forma consistente em toda a interface.
- Em telas estreitas, preservar o acesso ao formulário, à lista e aos totais sem exigir uma largura de desktop.

## 6. Critérios de aceite

1. É possível cadastrar uma despesa informando título, valor positivo e uma categoria permitida.
2. Campos vazios, valor zero ou negativo impedem o cadastro e apresentam orientação de correção.
3. Após um cadastro válido, a despesa aparece na lista com título, valor e categoria.
4. O total geral corresponde à soma dos valores cadastrados.
5. Os totais por categoria correspondem à soma das despesas de cada categoria, incluindo zero para categorias sem despesas.
6. O estado vazio apresenta lista vazia e totais zerados.
7. Recarregar a página remove os dados da sessão anterior.
8. Toda interação é conectada por TypeScript, sem eventos inline no HTML; a estrutura principal da página está declarada diretamente no HTML.
9. Os tipos do domínio estão em `src/types.ts` e a interface usa tema escuro sem preto absoluto.
