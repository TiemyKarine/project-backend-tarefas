const express = require('express')

const app = express()
app.use(express.json());

let tarefas = [];
let proximoId = 1;

const PORT = 3000

app.get('/tarefas', (req, res) => {
    res.json(tarefas)
})

app.post('/tarefas', (req, res) => {
    const {titulo} = req.body;

    if(!titulo || typeof titulo !== "string" || !titulo.trim()){
        return res.status(400).json ({ erro: "Informe um titulo valido: "})
    }
    const tarefas = {
        id: proximoId++,
        titulo: titulo.trim(),
        concluida: false,
    };

    tarefas.push(tarefas);
    res.status(201).json(tarefas)
})

app.put("/tarefas/:id", (req, res) => {
    const tarefas = tarefas.find((item) => item.id === Number(req.params.id))

    if(tarefas){
        return res.status(404).json({erro: "Tarefas não encontradas!"})
    }
    const { titulo, concluida} = req.body;

    if(titulo !== undefined){
        if(typeof titulo !== "string" || !titulo.trim()){
            return res.status().json({erro: " O titulo precisa ser válido."})
        }
        tarefas.titulo = titulo.trim();
    }
    if(concluida !== undefined){
        if(typeof concluida !== "boolean"){
            return res.status(400).json({erro: "Concluida precisa ser true ou false."})
        }
        tarefas.concluida = concluida;
    }
    res.json(tarefas);
})

app.delete('/tarefas/:id', (req, res) => {
    const indice = tarefas.findIndex((item) => item.id === Number(req.params.id))

    if(indice === -1){
        return res.status(404).json({erro:"Tarefas não encontrada."})
    }
    tarefas.splice(indice, 1)
    res.status(204).send()
})

app.listen(PORT, () => {
    console.log (`App online na porta ${PORT}`)
})