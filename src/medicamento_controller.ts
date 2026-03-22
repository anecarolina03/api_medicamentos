
import { Request, Response } from "express"

interface Medicine {
    id: string
    nome: string
    principioAtivo: string
    laboratorio: string
    dosagem: string
    formaFarmaceutica: string
    categoria: string
    tarja: string
    necessitaReceita?: boolean
}

const medicines: Medicine[] = []

export const createMedicine = (req: Request, res: Response) => {
    const {
        nome,
        principioAtivo,
        laboratorio,
        dosagem,
        formaFarmaceutica,
        categoria,
        tarja,
        necessitaReceita
    } = req.body

    if (
        !nome ||
        !principioAtivo ||
        !laboratorio ||
        !dosagem ||
        !formaFarmaceutica ||
        !categoria ||
        !tarja
    ) {
        return res.status(400).json({
            message: "Campos obrigatórios não informados"
        })
    }

    

    const newMedicine: Medicine = {
        id: Date.now().toString(),
        nome,
        principioAtivo,
        laboratorio,
        dosagem,
        formaFarmaceutica,
        categoria,
        tarja,
        necessitaReceita
    }

    medicines.push(newMedicine)

    return res.status(201).json({
        message: "Medicamento cadastrado com sucesso",
        data: newMedicine
    })
}

export const getMedicines = (req: Request, res: Response) => {
    try {
        return res.status(200).json({
            message: "Lista de medicamentos",
            data: medicines
        })
    } catch (error) {
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}

export const getMedicineById = (req: Request, res: Response) => {
    try {
        const id = req.params.id as string

        const medicine = medicines.find(m => m.id === id)

        if (!medicine) {
            return res.status(404).json({
                message: "Medicamento não encontrado"
            })
        }

        return res.status(200).json({
            message: "Medicamento encontrado",
            data: medicine
        })
    } catch (error) {
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}

export const updateMedicine = (req: Request, res: Response) => {
    try {
        const id = req.params.id as string

        const medicineIndex = medicines.findIndex(m => m.id === id)

        if (medicineIndex === -1) {
            return res.status(404).json({
                message: "Medicamento não encontrado"
            })
        }

        const {
            nome,
            principioAtivo,
            laboratorio,
            dosagem,
            formaFarmaceutica,
            categoria,
            tarja,
            necessitaReceita
        } = req.body

        if (
            !nome ||
            !principioAtivo ||
            !laboratorio ||
            !dosagem ||
            !formaFarmaceutica ||
            !categoria ||
            !tarja
        ) {
            return res.status(400).json({
                message: "Campos obrigatórios não informados"
            })
        }

        const updatedMedicine: Medicine = {
            id,
            nome,
            principioAtivo,
            laboratorio,
            dosagem,
            formaFarmaceutica,
            categoria,
            tarja,
            necessitaReceita
        }

        medicines[medicineIndex] = updatedMedicine

        return res.status(200).json({
            message: "Medicamento atualizado com sucesso",
            data: updatedMedicine
        })
    } catch (error) {
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}

export const deleteMedicine = (req: Request, res: Response) => {
    try {
        const id = req.params.id as string

        const medicineIndex = medicines.findIndex(m => m.id === id)

        if (medicineIndex === -1) {
            return res.status(404).json({
                message: "Medicamento não encontrado"
            })
        }

        const deletedMedicine = medicines[medicineIndex]

        medicines.splice(medicineIndex, 1)

        return res.status(200).json({
            message: "Medicamento removido com sucesso",
            data: deletedMedicine
        })
    } catch (error) {
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}

