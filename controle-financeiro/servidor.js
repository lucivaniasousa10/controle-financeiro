const express = require("express")
const app = express()
const router = require("./routes/router")
const erros = require("./middlewares/erros")
const Controle = require("./classes/Controle")
const sistema = new Controle()

app.use(express.json())
app.use(router)
app.get("/saldo", async (req, res) => {
    const saldo = await sistema.calcularSaldo()
    res.json({ saldo })
})

app.use(erros)
app.listen(3000, () => {
    console.log("servidor em: http://localhost:3000")
})