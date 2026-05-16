import { Op, where } from "sequelize"
import db from "../models/index.js"
import slugify from "slugify"
import { raw } from "express"


const category = {

    get: async (req, res) => {
        try {
            const category = await db.category.findAll({
                attributes: ['id', 'name', "slug", 'hot'],
                order: [
                    ["name", "ASC"],
                ],
            })
            res.json({ mes: "lấy tất cả category thành công", data: category })
        } catch (error) {
            console.log(error);
            return res.json({ mes: "error at Sever-controler", err: true })
        }
    },
    findTrash: async (req, res) => {
        try {
            const category = await db.comic.findAll({})
            const array = []
            category.map((item, index) => {
                array.push(item.slug)
            })
            array.filter((item) => {
                let index = 0
                array.map((data) => {
                    if (item == data) {
                        index++
                    }
                })
                if (index > 1) {
                    console.log(item);
                }
            })
            res.json({ mes: "lấy tất cả category thành công" })
        } catch (error) {
            console.log(error);
            return res.json({ mes: "error at Sever-controler", err: true })
        }
    },
    getNameCategoty: async (req, res) => {
        try {
            const id = req.params.id
            const data = await db.category.findOne({
                where: {
                    slug: id
                },
                attributes: ["id", "name", "slug"],
            })
            return res.json({
                mes: 'lấy category detail thành công ',
                data: data,
            })
        } catch (error) {
            console.log(error);
            return res.json({ mes: "error at Sever-controler", err: true })
        }
    },
    getCategoryById: async (req, res) => {
        try {
            let id = req.params.id
            const limit = 21
            const page = Math.max(1, parseInt(req.query.page) || 1)
            const offset = (Number(page) - 1) * limit
            const dataCategory = new Promise(async (res, rej) => {
                try {
                    const data = await db.category.findOne({
                        where: { slug: id },
                        attributes: ["id", "name", "slug"],
                        include: [{
                            model: db.StoryCategory, limit: limit, offset: offset, attributes: ["storyId"], order: [["storyId", 'DESC']], include: [{
                                model: db.story, attributes: ["id", "name", "slug", "img", "avgLike"],
                                include: [{ model: db.chapter, attributes: ["id", "name", "createdAt"], separate: true, limit: 1, order: [["name", 'DESC']] }],
                            }],
                        }]
                        , raw: false, nest: true,
                    })
                    res(data)
                } catch (error) {
                    rej(error)
                }
            })

            const totalPage = new Promise(async (res, rej) => {
                try {
                    const idCate = await db.category.findOne({
                        where: { slug: id },
                        attributes: ["id"],
                    })
                    id = idCate.id
                    let data = await db.StoryCategory.count({
                        where: { categoryId: id }
                    })
                    res(data)
                } catch (error) {
                    rej(error)
                }

            })
            const [data, dataTotalPage] = await Promise.all([dataCategory, totalPage])
            return res.json({
                mes: 'lấy category detail thành công ',
                totalPage: Math.ceil(dataTotalPage / limit),
                data: data,
            })
        } catch (error) {
            console.log({ "error at Sever-controler": error });
            return res.json({ mes: "error at Sever-controler", err: true })
        }
    },
    create: async (req, res) => {
        try {
            const { name } = req.body
            const slugName = slugify(name, {
                lower: true
            })
            const newCategory = await db.category.create({ slug: slugName, ...req.body })
            res.json({
                message: 'đăng newCategory thành công',
                data: newCategory
            })
        } catch (error) {
            console.log(error);
            return res.json({ mes: "error at Sever-controler", err: true })
        }

    },
    update: async (req, res) => {
        try {
            const id = req.params.id
            const updateCategory = await db.category.update(req.body, {
                where: {
                    id: id,
                },
            })
            res.json({
                mes: 'update category thành công',
                data: updateCategory
            })
        } catch (error) {
            console.log(error);
            return res.json({ mes: "error at Sever-controler", err: true })
        }
    },
    delete: async (req, res) => {
        try {
            const id = req.params.id
            const deleteCategory = await db.category.destroy({
                where: {
                    id: id
                }
            })
            res.json({
                mes: 'xóa category thành công',
                data: deleteCategory
            })
        } catch (error) {
            res.json({ mes: "lỗi khi xóa thể loại ở sever" })
            console.log(error);
        }
    },



}
export default category