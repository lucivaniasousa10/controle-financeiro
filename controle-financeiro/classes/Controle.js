const fs = require("fs/promises")
const Movimentacao = require("./Movimentacao")

class Controle {
    async lerArquivo() {
        const dados = await fs.readFile("movimentacoes.json", "utf8")
        return JSON.parse(dados)
    }

    async salvarArquivo(movimentacoes) {
        await fs.writeFile(
            "movimentacoes.json",
            JSON.stringify(movimentacoes, null, 2)
        )
    }

    async adicionar(descricao, valor, categoria, tipo) {
        const movimentacoes = await this.lerArquivo()
        let id = 1
        if (movimentacoes.length > 0) {
            id = movimentacoes[movimentacoes.length - 1].id + 1
        }

        const movimentacao = new Movimentacao(id, descricao, valor, categoria, tipo)
        movimentacoes.push(movimentacao)
        await this.salvarArquivo(movimentacoes)
        return movimentacao
    }

    async listar() {
        return await this.lerArquivo()
    }

    async buscar(id) {
        const movimentacoes = await this.lerArquivo()
        return movimentacoes.find(m => m.id === Number(id))
    }

    async atualizar(id, descricao, valor, categoria, tipo) {
        const movimentacoes = await this.lerArquivo()
        const movimentacao = movimentacoes.find(m => m.id === Number(id))
        if (!movimentacao) {
            return false
        }

        movimentacao.descricao = descricao
        movimentacao.valor = valor
        movimentacao.categoria = categoria
        movimentacao.tipo = tipo
        await this.salvarArquivo(movimentacoes)
        return true
    }

    async remover(id) {
        const movimentacoes = await this.lerArquivo()
        const resultado = movimentacoes.filter(m => m.id !== Number(id))
        if (resultado.length === movimentacoes.length) {
            return false
        }

        await this.salvarArquivo(resultado)
        return true
    }

    async calcularSaldo() {
        const movimentacoes = await this.lerArquivo()
        let saldo = 0
        movimentacoes.forEach(m => {
            if (m.tipo === "receita") {
                saldo += m.valor
            } else {
                saldo -= m.valor
            }
        })

        return saldo
    }
}

module.exports = Controle