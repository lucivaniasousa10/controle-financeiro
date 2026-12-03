# Controle Financeiro

Um programa simples para organizar suas receitas e despesas e saber quanto dinheiro sobra no final.

## Sobre o projeto

O Controle Financeiro permite registrar cada movimentação de dinheiro com:

- Descrição;
- Valor;
- Categoria;
- Tipo (`receita` ou `despesa`).

Os dados são salvos no arquivo `movimentacoes.json`, então nada se perde ao fechar o programa.

## Funcionalidades

Pelo menu do terminal você pode:

1. Cadastrar receita;
2. Cadastrar despesa;
3. Listar movimentações;
4. Buscar movimentação pelo ID;
5. Editar movimentação;
6. Excluir movimentação;
7. Consultar saldo;
0. Sair.

O saldo é a soma das receitas menos as despesas.

## Como rodar

**Requisitos:** [Node.js](https://nodejs.org/) 18 ou superior.

Dentro da pasta do projeto, instale as dependências:

```bash
npm install
```

Inicie o menu no terminal:

```bash
npm start
```

## API

O projeto também funciona como uma API com Express, usando os mesmos dados do menu.

Para iniciar o servidor:

```bash
npm run dev
```

Ele ficará disponível em `http://localhost:3000`.

| Método | Rota | O que faz |
|--------|------|-----------|
| GET | `/movimentacoes` | Lista todas |
| GET | `/movimentacoes/:id` | Busca uma |
| POST | `/movimentacoes` | Cadastra |
| PUT | `/movimentacoes/:id` | Edita |
| DELETE | `/movimentacoes/:id` | Exclui |
| GET | `/saldo` | Mostra o saldo |

Exemplo de corpo para cadastrar ou editar:

```json
{
  "descricao": "Salário",
  "valor": 2500,
  "categoria": "Trabalho",
  "tipo": "receita"
}
```

Se o ID não existir, a API responde com erro 404.

> Execute o menu e o servidor sempre a partir da pasta do projeto, pois os dois usam o mesmo arquivo `movimentacoes.json`.

## Estrutura

```
├── classes/        # Regras do sistema e modelo de movimentação
├── middlewares/    # Tratamento de erros
├── routes/         # Rotas da API
├── index.js        # Menu no terminal
├── servidor.js     # Servidor Express
└── movimentacoes.json
```

## Tecnologias

- JavaScript;
- Node.js;
- Express;
- Prompt-sync.
