import chapter from "../controllers/chapter-controller.js"
import express from "express"
import { verifyToken } from "../middlewares/verify.js"
const router = express.Router()

router.get('/', chapter.getall)
router.get('/sitemap/:limit/:offset', chapter.siteMap)
router.get('/countAllChapterSiteMap/:limit', chapter.countAllChapterSiteMap)

router.post('/create/', verifyToken, chapter.create)
router.delete('/delete/:id', verifyToken, chapter.delete)
router.put('/update/:id', verifyToken, chapter.update)
//
router.get('/detail/:id/:idChapter', chapter.getChapterDetail)
router.get('/allChapter/:id', chapter.getAllChapter)


export default router