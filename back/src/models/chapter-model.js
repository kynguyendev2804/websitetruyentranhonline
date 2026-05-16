'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class chapter extends Model {

    static associate(models) {
      chapter.belongsTo(models.story, { foreignKey: "storyId", targetKey: "slug" })
    }
  }
  chapter.init({
    name: DataTypes.INTEGER,
    img: DataTypes.STRING,
    view: DataTypes.INTEGER,
    storyId: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'chapter',
  });
  return chapter;
};