import express from "express"
const cors = require("cors")
const dotenv = require("dotenv")
import comicRoute from './routes/comic-route.js'
import chapterRoute from './routes/chapter-route'
import adminRoute from "./routes/admin-route.js"
import sliderRoute from "./routes/slider-route"
import rankViewRoute from "./routes/rankView-route"
import categoryRoute from "./routes/category-route.js"
import cookieParser from "cookie-parser"
import { handleCron } from "./config/cron.js"
dotenv.config()
const connectDB = require("./config/connectSql.js")

const app = express()
const port = process.env.port || 8080

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.use((err, req, res, next) => {
    console.error("Lỗi toàn cục:", err);
    res.status(500).json({ error: "Lỗi hệ thống, vui lòng thử lại!" });
});
app.use('/api/admin', adminRoute)
app.use('/api/comic', comicRoute)
app.use('/api/chapter', chapterRoute)
app.use('/api/slider', sliderRoute)
app.use('/api/rankView', rankViewRoute)
app.use('/api/category', categoryRoute)


app.listen(port, () => {
    console.log(`server running on port *${port}`);
})
connectDB()
handleCron()
app.get('/', (req, res) => {
    res.send('sever nodejs DocManhwa - Kydtrai11')
})






