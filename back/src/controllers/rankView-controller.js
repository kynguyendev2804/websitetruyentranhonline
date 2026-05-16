import db from "../models/index.js";
import Sequelize from "sequelize";
const { Op } = require('sequelize');

const rankview = {

   change: async (req, res) => {
      try {
         const id = req.params.id
         const exit = await db.rankView.findOne({
            where: { storyId: id }
         })
         if (exit) {
            await db.rankView.update({
               viewDay: Sequelize.literal("viewDay + 1"),
               viewWeek: Sequelize.literal("viewWeek + 1"),
               viewMonth: Sequelize.literal("viewMonth + 1"),
               view: Sequelize.literal("view + 1"),
            }, { where: { storyId: id } })
         } else {
            await db.rankView.create({
               storyId: id
            })
         }
         return {
            mes: ' change rankView Success! ',
            // data: comicNew.rows,
         }

      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler", err: true })
      }
   },
   get14TopView: async (req, res) => {
      try {
         const data = await db.rankView.findAll({
            attributes: ["viewDay"],
            include: [{
               model: db.story, attributes: ['id', 'name', 'slug', 'img', "avgLike"],
               include: [{ model: db.chapter, attributes: ["id", "name"], separate: true, limit: 1, order: [["name", 'DESC']] }]
            }]
            ,
            raw: false, nest: true,
            order: [[`viewDay`, 'DESC']],
            limit: 14
         })
         return res.json({
            mes: ' lấy 10 top view thành công ',
            data: data,
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler get10TopView", err: true })
      }
   },
   get10TopView: async (req, res) => {
      try {
         const week = new Promise(async (res, rej) => {
            try {
               const data = await db.rankView.findAll({
                  attributes: ['viewWeek'],
                  include: [{
                     model: db.story, attributes: ['id', 'name', 'slug', 'img', "avgLike"],
                     include: [{
                        model: db.category, attributes: ['id', 'name', 'slug'], through: { attributes: [] }
                     }],
                  }],
                  raw: false, nest: true,
                  order: [[`viewWeek`, 'DESC']],
                  limit: 10
               })
               res(data)
            } catch (error) {
               rej(error)
            }
         })
         const month = new Promise(async (res, rej) => {
            try {
               const data = await db.rankView.findAll({
                  attributes: ['viewMonth'],
                  include: [{
                     model: db.story, attributes: ['id', 'name', 'slug', 'img', "avgLike"],
                     include: [{
                        model: db.category, attributes: ['id', 'name', 'slug'], through: { attributes: [] }
                     }],
                  }],
                  raw: false, nest: true,
                  order: [[`viewMonth`, 'DESC']],
                  limit: 10
               })
               res(data)
            } catch (error) {
               rej(error)
            }
         })
         const all = new Promise(async (res, rej) => {
            try {
               const data = await db.rankView.findAll({
                  attributes: ['view'],
                  include: [{
                     model: db.story, attributes: ['id', 'name', 'slug', 'img', "avgLike"],
                     include: [{
                        model: db.category, attributes: ['id', 'name', 'slug'], through: { attributes: [] }
                     }],
                  }],
                  raw: false, nest: true,
                  order: [[`view`, 'DESC']],
                  limit: 10
               })
               res(data)
            } catch (error) {
               rej(error)
            }
         })
         const [viewWeek, viewMonth, viewAll] = await Promise.all([week, month, all])
         return res.json({
            mes: ' lấy 10 top view thành công ',
            dataWeek: viewWeek,
            dataMonth: viewMonth,
            dataAll: viewAll,
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at Sever-controler get10TopView", err: true })
      }
   },
}

export default rankview