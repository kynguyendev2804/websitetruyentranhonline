import category from "../controllers/category-controller.js"
import express from "express"
import { verifyToken } from "../middlewares/verify.js"

const router = express.Router()

router.get('/', category.get)
router.get('/getName/:id', category.getNameCategoty)
router.get('/getDetailCategory/:id', category.getCategoryById)
router.post('/', verifyToken, category.create)
router.put('/update/:id', category.update)
router.delete('/delete/:id', category.delete)

// router.put('/update/:id', verifyToken, category.update)
// router.delete('/delete/:id', verifyToken, category.delete)

export default router