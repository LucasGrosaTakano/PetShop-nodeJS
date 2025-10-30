const express = require('express')
const app = express()

app.listen(3000)
app.use(express.json ())

cadastros = []

app.get('/pets', (req,res) =>{
    res.json({
        cadastros
    })
})


app.post ('/pets', (req,res ) =>{
const nome = req.body.nome
const especie = req.body.especie
const idade = req.body.idade

cadastros.push({
    nome,
    especie,
    idade
})

res.json({
    mensagem: "cadastro realizado com sucesso!!!!!!"
})
})