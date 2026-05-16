import rankView from "../controllers/rankView-controller.js"
import express from "express"

const router = express.Router()

///
router.get('/change/:id', rankView.change)
router.get('/get14TopView', rankView.get14TopView)
router.get('/get10TopView', rankView.get10TopView)




export default router