import { Router } from "express"
import {
    createMedicine,
    getMedicines,
    getMedicineById,
    updateMedicine,
    deleteMedicine
} from "../medicamento_controller"

const router = Router()

router.post("/medicamentos", createMedicine)
router.get("/medicamentos", getMedicines)
router.get("/medicamentos/:id", getMedicineById)
router.put("/medicamentos/:id", updateMedicine)
router.delete("/medicamentos/:id", deleteMedicine)

export default router
