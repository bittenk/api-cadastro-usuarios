import express from 'express'
import { PrismaClient } from './generated/prisma/client.js'

const prisma = new PrismaClient()
const app = express()

app.use(express.json())

// Listar Usuários (com filtro opcional)
app.get('/usuarios', async (req, res) => {
    try {
        // Declaramos a variável com let para que ela possa ser preenchida
        let users 

        // Verificamos se existe algum parâmetro na query (nome, email ou idade)
        if (Object.keys(req.query).length > 0) {
            users = await prisma.user.findMany({
                where: {
                    // O Prisma 6 ignora campos 'undefined', então o filtro funciona bem assim:
                    name: req.query.name,
                    email: req.query.email,
                    age: req.query.age
                }
            })
        } else {
            users = await prisma.user.findMany()
        }
        
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar usuários" })
    }
})

// Criar Usuário
app.post('/usuarios', async (req, res) => {
    try {
        const newUser = await prisma.user.create({
            data: {
                email: req.body.email,
                name: req.body.name, // Use 'name' no JSON
                age: req.body.age
            }
        })
        res.status(201).json(newUser)
    } catch (error) {
        res.status(500).json({ error: "Erro ao criar usuário" })
    }
})

// Editar Usuário
app.put('/usuarios/:id', async (req, res) => {
    try {
        // Precisamos atribuir o resultado a uma constante para enviá-la no response
        const updatedUser = await prisma.user.update({
            where: {
                id: req.params.id
            },
            data: {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        })
        res.status(200).json(updatedUser)
    } catch (error) {
        res.status(500).json({ error: "Erro ao atualizar usuário" })
    }
})

// Deletar Usuário
app.delete('/usuarios/:id', async (req, res) => {
    try {
        await prisma.user.delete({
            where: {
                id: req.params.id
            }
        })
        res.status(200).json({ message: "Usuário deletado com sucesso!" })
    } catch (error) {
        res.status(500).json({ error: "Erro ao deletar usuário" })
    }
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`)
})