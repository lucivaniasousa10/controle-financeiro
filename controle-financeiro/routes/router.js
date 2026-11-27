const express = require("express")
const router = express.Router()

const movimentacoes = require("./movimentacoes")

router.use("/movimentacoes", movimentacoes)

module.exports = router