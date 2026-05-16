import db from "../models/index.js";
import slugify from "slugify"
import Sequelize, { and, or, where } from "sequelize";
const { Op } = require('sequelize');
import moment from "moment"
import rankview from "./rankView-controller.js";

const comic = {
   getall: async (req, res) => {
      try {
         const page = Math.max(1, parseInt(req.query.page) || 1)
         const limit = 36
         const offset = (Number(page) - 1) * limit
         const comic = new Promise(async (res, rej) => {
            try {
               let data = await db.story.findAll({
                  include: [{ model: db.chapter, attributes: ["id", "name", "createdAt"], separate: true, limit: 2, order: [["name", 'DESC']] }],
                  raw: false, nest: true,
                  order: [
                     ['timeNewChapter', 'DESC'],
                  ],
                  limit: limit, offset: offset,
                  attributes: ['id', 'name', "slug", 'img', "createdAt",],

               })
               res(data)
            } catch (error) {
               rej(error)
            }
         })

         const totalPage = new Promise(async (res, rej) => {
            try {
               let data = await db.story.count({
               })
               res(data)
            } catch (error) {
               rej(error)
            }
         })
         const [data, dataTotalPage] = await Promise.all([comic, totalPage])
         return res.json({
            mes: 'lấy tất cả thành công',
            totalPage: Math.ceil(dataTotalPage / limit),
            data: data
         })

      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở getall Controler Sever", err: true })
      }
   },
   countAllComic: async (req, res) => {
      try {
         const limit = req.query.limit
         let data = await db.comic.count({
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

   siteMap: async (req, res) => {
      try {
         const { limit, offset } = req.params
         const data = await db.story.findAll({
            limit: Number(limit), offset: Number(offset),
            attributes: ['id', "slug"],
            order: [['id', 'DESC']],

         })
         return res.json({
            mes: "select siteMap comic success!",
            data: data
         })
      } catch (error) {
         console.log(req.params);
         return res.json({ mes: "Lỗi ở siteMap comic Sever", err: true })
      }
   },


   ///
   newSiries: async (req, res) => {
      try {
         const comic = await db.story.findAll({
            include: [{ model: db.chapter, separate: true, limit: 2, attributes: ["id", "name", "createdAt"], order: [["name", "DESC"]] }], raw: false, nest: true,
            order: [
               ['createdAt', 'DESC'],
            ],
            attributes: ['id', 'name', "slug", 'img', "createdAt",],
            limit: 5
         })
         return res.json({
            mes: ' tìm newSiries thành công',
            data: comic
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở Random Controler Sever", err: true })
      }
   },

   filltercomic: async (req, res) => {
      const Op = Sequelize.Op
      try {
         const q = req.query.q
         let text = q.replace(/-/g, " ")
         if (text) {
            const comic = await db.story.findAll({
               where: {
                  name: {
                     [Op.like]: `%${text}%`
                  }
               },
               limit: 5,
               attributes: ['id', 'name', "slug", 'img',],
               include: [{ model: db.chapter, separate: true, limit: 1, attributes: ["id", "name", "createdAt"], order: [["name", "DESC"]] },
               { model: db.category, attributes: ['id', 'name', 'slug'] }],
               raw: false, nest: true,
               order: [
                  ['id', 'DESC'],
               ],
            })
            return res.json({
               mes: 'fillter tất cả thành công',
               data: comic
            })
         }
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở Random Controler Sever", err: true })
      }
   },
   fillterAllcomic: async (req, res) => {
      const Op = Sequelize.Op
      try {
         const q = req.query.q
         let text = q.replace(/-/g, " ")
         if (text) {
            const comic = await db.story.findAll({
               where: {
                  name: {
                     [Op.like]: `%${text}%`
                  }
               },
               attributes: ['id', 'name', "slug", 'img', "avgLike"],
               include: [{ model: db.chapter, separate: true, limit: 1, attributes: ["id", "name", "createdAt"], order: [["name", "DESC"]] }]
               , raw: false, nest: true,
               limit: 45,
               order: [
                  ['id', 'DESC'],
               ],
            })
            return res.json({
               mes: 'fillter tất cả thành công',
               data: comic
            })
         }
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở Random Controler Sever fillterAllcomic", err: true })
      }
   },

   getcomicbyid: async (req, res) => {
      try {
         const id = req.params.id
         const data = await db.story.findOne({
            where: {
               slug: id
            },
            attributes: ['id', 'name', 'des', "slug", 'img', "like", "avgLike", "follow"],
            include: [{
               model: db.chapter, separate: true, order: [["name", "desc"]],
               attributes: ['name', "id", "createdAt"]
            }, {
               model: db.category, attributes: ['id', 'name', 'slug']
            }, {
               model: db.rankView, attributes: ['view']
            }],
            raw: false, nest: true,
         })

         const updateView = rankview.change({ params: { id: data.id } })
         return res.json({
            mes: 'lấy story detail thành công ',
            data: data,
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở Random Controler Sever", err: true })
      }
   },
   create: async (req, res) => {
      try {
         const comicId = req.body.comicId
         const CateId = req.body.CateId

         const data = await db.category.findOne({
            where: {
               id: comicId
            },
            include: [{ model: db.comic, }], raw: false, nest: true,
         })
         // const se = db.comic.findByPk(comicId)
         //    .then((comic) => {
         //       if (!comic) {
         //          console.log("comicId not found!");
         //          return null;
         //       }

         //       return db.category.findByPk(CateId).then((cate) => {
         //          if (!cate) {
         //             console.log("cate not found!");
         //             return null;
         //          }
         //          comic.addcategory(cate);
         //          console.log(`>> added CateId id=${cate.id} to Tag id=${comic.id}`);
         //          return comicId;
         //       })

         //    })
         // const result = await db.comic.findOne({
         //    where: { id: 1 },
         //    include: [{ model: db.category }], raw: false, nest: true,
         // });
         // res.json(result)
         res.json(data)


         // const { name, img, des } = req.body
         // const slugName = slugify(name, { lower: true, locale: "vi" })
         // if (!name && !img && !des) {
         //    return res.json({ message: 'chưa điền đầy đủ thông tin' })
         // }
         // const newcomic = await db.comic.create({ slug: slugName, ...req.body })
         // return res.json({
         //    mes: 'tạo thành cônng',
         //    data: newcomic
         // })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở Random Controler Sever", err: true })
      }

   },
   update: async (req, res) => {
      try {
         const id = req.params.id
         const { name } = req.body
         const slugName = slugify(name, { lower: true, locale: "vi" })
         const updatecomic = await db.comic.update({ slug: slugName, ...req.body }, {
            where: {
               id: id,
            }, new: true
         })
         return res.json({
            mes: 'sửa thành công',
            data: updatecomic
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở Random Controler Sever", err: true })
      }
   },
   delete: async (req, res) => {
      try {
         const id = req.params.id
         const deletecomic = await db.comic.destroy({
            where: {
               slug: id
            }
         })
         const deleteChapter = await db.chapter.destroy({
            where: {
               comicId: id
            }
         })
         const deleteRankView = await db.rankView.destroy({
            where: {
               comicId: id
            }
         })
         const findcmt = await db.cmt.findAll({
            where: {
               comicId: id
            }
         })
         findcmt.length > 0 && findcmt.map(async (data, index) => {
            const deleteCmtReply = await db.reply.destroy({
               where: {
                  cmtId: data.id
               }
            })
         })
         const deleteCmt = await db.cmt.destroy({
            where: {
               comicId: id
            }
         })

         return res.json({
            mes: 'xóa thành công',
            data: deletecomic
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở Random Controler Sever", err: true })
      }
   },
   avgLike: async (req, res) => {
      try {
         const id = req.params.id
         const comic = await db.story.findOne({
            where: { id: id, }
         })
         const avg = (comic.like * comic.avgLike + req.body.like) / (comic.like + 1)
         const updateLike = await db.story.update({ avgLike: avg.toFixed(1), like: comic.like + 1 }, {
            where: {
               id: id,
            },
         })
         return res.status(200).json({ "like thành công": updateLike })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },
   like: async (req, res) => {
      try {
         const id = req.params.id
         const comic = await db.comic.findOne({
            where: { slug: id, }
         })
         const updateLike = await db.comic.update({ like: comic.like + 1 }, {
            where: {
               slug: id,
            },
         })
         return res.status(200).json({ "like thành công": updateLike })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },
   follow: async (req, res) => {
      try {
         const id = req.params.id
         const follow = req.body.follow
         const updateFollow = await db.comic.update({ follow: follow }, {
            where: {
               id: id,
            },
         })
         return res.status(200).json({ "update follow thành công": updateFollow })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },

}
export default comic