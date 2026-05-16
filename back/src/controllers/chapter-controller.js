import { Op } from "sequelize";
import db from "../models/index.js";
import slugify from "slugify";
import rankview from "./rankView-controller.js";


const chapter = {
   getall: async (req, res) => {
      try {
         const page = Math.max(1, parseInt(req.query.page) || 1)
         const limit = 5
         const offset = (Number(page) - 1) * limit
         const chapter = await db.chapter.findAll({
            include: [{ model: db.comic, attributes: ['name', 'id',] }], raw: false, nest: true,
            order: [
               ['id', 'DESC'],
            ],
            limit: limit, offset: offset
         })
         const totalPage = await db.chapter.count({
         })
         return res.json({
            mes: 'lấy tất cả thành công',
            totalPage: Math.ceil(totalPage / limit),
            data: chapter
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },
   siteMap: async (req, res) => {
      try {
         const { limit, offset } = req.params
         const page = Math.max(1, parseInt(offset) || 1)
         const data = await db.chapter.findAll({
            limit: Number(limit), offset: Number(page),
            include: [{ model: db.story, attributes: ["slug"] }], raw: false, nest: true,
            attributes: ['id', "name"],
            order: [['id', 'DESC']],
         })
         return res.json({
            mes: "select siteMap chapter success!",
            data: data
         })
      } catch (error) {
         console.log({ "Lỗi ở getall Controler Sever": error });
         return res.json({ mes: "Lỗi ở getall Controler Sever", err: true })
      }
   },
   countAllChapterSiteMap: async (req, res) => {
      try {
         const limit = req.params.limit
         let data = await db.chapter.count({
         })
         return res.json({
            mes: 'lấy tất cả thành công',
            data: data,
            totalPage: Math.ceil(data / limit),
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở getall Controler Sever", err: true })
      }
   },



   getChapterDetail: async (req, res) => {
      try {
         const idComic = req.params.id
         const idChapter = req.params.idChapter
         const chapter = await db.chapter.findOne({
            where: {
               storyId: idComic,
               name: idChapter
            },
            include: [{ model: db.story, attributes: ['id', 'name', 'slug', 'img', "avgLike"] }], raw: false, nest: true,
            attributes: {
               exclude: ['updatedAt']
            },
         })
         if (chapter) {
            const update = db.chapter.update({ view: chapter.view + 1 }, {
               where: {
                  storyId: idComic,
                  name: idChapter
               },
            })
            const updateView = rankview.change({ params: { id: chapter.story.id } })
         }
         return res.json({
            mes: 'lấy chapter detail thành công',
            data: chapter,
         })

      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },
   getAllChapter: async (req, res) => {
      const id = req.params.id
      try {
         const chapter = await db.chapter.findAll({
            where: {
               storyId: id
            },
            order: [
               ['name', 'DESC'],
            ],
            attributes: ['name', "id"]
         })
         return res.json({
            mes: 'lấy all chapter thành công',
            data: chapter
         })

      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },

   create: async (req, res) => {
      try {
         const slugName = slugify(req.body.name, {
            lower: true
         })
         const newchapter = await db.chapter.create({ slug: slugName, ...req.body })
         const now = new Date()
         const update = await db.comic.update({ createdAt: now }, {
            where: { slug: req.body.comicId }
         })
         res.json({
            message: 'đăng chapter thành công',
            data: newchapter
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }

   },
   update: async (req, res) => {
      try {
         const id = req.params.id
         const { name } = req.body
         const slugName = slugify(name, {
            lower: true
         })
         const updatechapter = await db.chapter.update({ slug: slugName, ...req.body }, {
            where: {
               id: id,
            },
         })
         res.json({
            message: 'update chapter thành công',
            data: updatechapter
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })

      }
   },
   delete: async (req, res) => {
      try {
         const id = req.params.id
         const deletechapter = await db.chapter.destroy({
            where: {
               id: id
            }
         })
         res.json({
            mes: 'xóa chapter thành công',
            data: deletechapter
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },
}
export default chapter