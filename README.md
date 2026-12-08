# Expense Tracker — Painel de Despesas

Aplicação web para cadastrar e acompanhar despesas de forma simples e visual. O painel reúne os lançamentos em uma lista, apresenta o total geral e os valores por categoria, além de exibir um gráfico para facilitar a visualização dos gastos.

Projeto desenvolvido como parte dos estudos de desenvolvimento Full Stack, com foco na prática de HTML, CSS, TypeScript e organização de código.

## Funcionalidades

- Cadastro de despesas com título, valor e categoria.
- Validação dos campos obrigatórios e de valores maiores que zero.
- Formatação de valores monetários no padrão brasileiro (R$).
- Listagem das despesas cadastradas durante a sessão.
- Cálculo automático do total geral e dos totais por categoria.
- Destaque da categoria com maior volume de despesas.
- Gráfico de barras com a distribuição dos gastos por categoria.
- Interface responsiva com tema escuro.

### Categorias disponíveis

- Alimentação
- Transporte
- Lazer
- Saúde
- Outros

## Tecnologias utilizadas

- **HTML5** — estrutura semântica da aplicação.
- **CSS3** — estilização e layout responsivo.
- **TypeScript** — tipagem, validações, regras de negócio e manipulação da interface.
- **Vite** — servidor de desenvolvimento e ferramenta de build.
- **Chart.js** — visualização dos totais por categoria.

## Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- npm (incluído na instalação do Node.js).

### Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/HenriqueFernandes14/expense-tracker.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd expense-tracker
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse no navegador o endereço exibido pelo Vite no terminal.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento. |
| `npm run build` | Verifica os tipos TypeScript e gera a versão de produção. |
| `npm run preview` | Executa uma prévia local da versão de produção. |

## Estrutura do projeto

```text
expense-tracker/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── main.ts
│   ├── style.css
│   └── types.ts
├── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## Observação sobre os dados

As despesas são armazenadas somente em memória enquanto a aplicação está aberta. Portanto, os dados são reiniciados ao atualizar ou fechar a página. O projeto não utiliza banco de dados, autenticação ou persistência local.

## Próximos passos

O escopo atual contempla as funcionalidades principais do painel. Melhorias como edição e remoção de despesas, persistência dos dados e filtros poderão ser consideradas em versões futuras.

## Autor

Desenvolvido por **Henrique Fernandes**.

- GitHub: [@HenriqueFernandes14](https://github.com/HenriqueFernandes14)
- Repositório: [expense-tracker](https://github.com/HenriqueFernandes14/expense-tracker)
