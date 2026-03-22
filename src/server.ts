import express from "express"
import medicamentoRoutes from "./routes/medicamento_routes"

const app = express()

app.use(express.json())

app.use("/api", medicamentoRoutes)

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})
