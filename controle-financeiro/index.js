
const prompt = require("prompt-sync")()
const Controle = require("./classes/Controle")

const sistema = new Controle()

async function menu() {
    let opcao = ""

    while (opcao !== "0") {
        console.log("Escolha uma opção")
        console.log("1 Cadastrar receita")
        console.log("2 Cadastrar despesa")
        console.log("3 Listar movimentações")
        console.log("4 Buscar movimentação")
        console.log("5 Editar movimentação")
        console.log("6 Excluir movimentação")
        console.log("7 Consultar saldo")
        console.log("0 Sair")
        opcao = prompt("Escolha: ")

        if (opcao === "1" || opcao === "2") {
            const descricao = prompt("Descrição: ")
            const valor = Number(prompt("Valor: "))
            const categoria = prompt("Categoria: ")
            let tipo = "receita"

            if (opcao === "2") {
                tipo = "despesa"
            }

            await sistema.adicionar(descricao, valor, categoria, tipo)
            console.log("Movimentação cadastrada")

        } else if (opcao === "3") {
            const movimentacoes = await sistema.listar()
            movimentacoes.forEach(m => {
                console.log("ID:", m.id)
                console.log("Descrição:", m.descricao)
                console.log("Valor: R$", m.valor)
                console.log("Categoria:", m.categoria)
                console.log("Tipo:", m.tipo)
            })

        } else if (opcao === "4") {
            const id = Number(prompt("Coloque o ID: "))
            const movimentacao = await sistema.buscar(id)
            console.log(movimentacao || "Não encontrada")
        } else if (opcao === "5") {
            const id = Number(prompt("Coloque o ID: "))
            const descricao = prompt("Nova descrição: ")
            const valor = Number(prompt("Novo valor: "))
            const categoria = prompt("Nova categoria: ")
            const tipo = prompt("Novo tipo receita/despesa: ")
            const resultado = await sistema.atualizar(
                id, descricao, valor, categoria, tipo
            )

            if (resultado) {
                console.log("Movimentação atualizada")
            } else {
                console.log("Movimentação não encontrada")
            }

        } else if (opcao === "6") {
            const id = Number(prompt("Coloque o ID: "))
            const resultado = await sistema.remover(id)

            if (resultado) {
                console.log("Movimentação excluída")
            } else {
                console.log("Movimentação não encontrada")
            }
        } else if (opcao === "7") {
            const saldo = await sistema.calcularSaldo()
            console.log("Saldo atual: R$", saldo)
        } else if (opcao === "0") {
            break
        } else {
            console.log("Opção inválida")
        }
    }
}

menu()
