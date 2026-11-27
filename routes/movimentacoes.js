const express = require("express")
const router = express.Router()
const Controle = require("../classes/Controle")
const sistema = new Controle()

router.get("/", async (req, res) => {
    const movimentacoes = await sistema.listar()
    res.json(movimentacoes)
})

router.get("/:id", async (req, res) => {
    const movimentacao = await sistema.buscar(req.params.id)
    if (!movimentacao) {
        return res.status(404).json("Não encontrado")
    }
    res.json(movimentacao)
})

router.post("/", async (req, res) => {
    const { descricao, valor, categoria, tipo } = req.body
    const movimentacao = await sistema.adicionar(descricao, Number(valor), categoria, tipo)
    res.status(201).json(movimentacao)
})

router.put("/:id", async (req, res) => {
    const { descricao, valor, categoria, tipo } = req.body
    const resultado = await sistema.atualizar(req.params.id,descricao, Number(valor), categoria, tipo)
    if (!resultado) {
        return res.status(404).json("Não encontrado")
    }

    res.json("Movimentação atualizada")
})

router.delete("/:id", async (req, res) => {
    const resultado = await sistema.remover(req.params.id)
    if (!resultado) {
        return res.status(404).json("Não encontrado")
    }

    res.json("Movimentação excluída!")
})

module.exports = router