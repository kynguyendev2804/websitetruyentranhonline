import comic from "../controllers/comic-controller.js"
import express from "express"
import { verifyToken } from "../middlewares/verify.js"
const router = express.Router()

//
router.get('/getLastestUpdate', comic.getall)
router.get('/getDetailComic/:id', comic.getcomicbyid)
router.get('/newSeries', comic.newSiries)
router.get('/fillterAll', comic.fillterAllcomic)
router.get('/fillter', comic.filltercomic)
router.get('/countAllComic', comic.countAllComic)
router.get('/sitemap/:limit/:offset', comic.siteMap)
//

// router.post('/', verifyToken, comic.create)
router.post('/create', verifyToken, comic.create)
router.delete('/delete/:id', verifyToken, comic.delete)
router.put('/update/:id', verifyToken, comic.update)
router.put('/avgLike/:id', comic.avgLike)
router.put('/like/:id', comic.like)
router.put('/follow/:id', comic.follow)



export default router