import admin from "../controllers/admin-controller.js"
import express from "express"
import { verifyToken } from "../middlewares/verify.js"

const router = express.Router()

router.post('/register', admin.register)
router.post("/login", admin.login)
router.put("/changePassword", admin.chanePassword)
router.post("/refresh", admin.RefreshToken);
router.post("/logout", admin.logOut);

export default router