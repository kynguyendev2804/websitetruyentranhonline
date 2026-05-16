import slider from "../controllers/slider-controller.js"
import express from "express"
import { verifyToken } from "../middlewares/verify.js"

const router = express.Router()

router.get('/', slider.getSlider)
router.post('/create/:id', slider.createSlider)
router.delete('/delete/:id', slider.deleteSlider)

// router.put('/:id', verifyToken, slider.createSlider)
// router.put('/delete/:id', verifyToken, slider.updateSlider)

export default router