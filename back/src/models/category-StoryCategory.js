'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class StoryCategory extends Model {

    static associate(models) {
      StoryCategory.belongsTo(models.story, { foreignKey: "storyId", targetKey: "id" })
      StoryCategory.belongsTo(models.category, { foreignKey: "categoryId", targetKey: "id" })
    }
  }
  StoryCategory.init({
    storyId: DataTypes.INTEGER,
    categoryId: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'StoryCategory',
  });
  return StoryCategory;
};