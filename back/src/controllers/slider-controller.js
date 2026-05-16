import db from "../models/index.js";



const comic = {

   getSlider: async (req, res) => {
      try {
         const slider = await db.slider.findAll({
            include: [{
               model: db.story, attributes: ["id", "name", "img", "slug", "des"],
               include: [{
                  model: db.category, attributes: ['id', 'name', 'slug'], through: { attributes: [] }
               }],
            }],
            limit: 5,
            attributes: ['updatedAt'],
            raw: false, nest: true,
            order: [
               ['updatedAt', 'DESC'],
            ],
         })
         res.json({ mes: "lấy tất cả slider", data: slider })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "Lỗi ở slider Controler Sever", err: true })
      }
   },

   createSlider: async (req, res) => {
      try {
         const id = req.params.id
         const createSlider = await db.slider.create({
            storyId: id
         })
         res.json({
            mes: 'createSlider thành công',
            data: createSlider
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at createSlider Sever-controler", err: true })
      }
   },
   deleteSlider: async (req, res) => {
      try {
         const id = req.params.id
         const deleteSlider = await db.slider.destroy({
            where: {
               storyId: id,
            },
         })
         res.json({
            mes: 'deleteSlider thành công',
            data: deleteSlider
         })
      } catch (error) {
         console.log(error);
         return res.json({ mes: "error at deleteSlider Sever-controler", err: true })
      }
   },

}
export default comic