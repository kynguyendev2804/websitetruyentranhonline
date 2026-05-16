'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class category extends Model {

    static associate(models) {
      category.belongsToMany(models.story, {
        through: 'StoryCategory',
        // foreignKey: 'storyId',
        // otherKey: 'categoryId',
      });
      category.hasMany(models.StoryCategory, { sourceKey: 'id' })

    }
  }
  category.init({
    name: DataTypes.STRING,
    slug: DataTypes.STRING,
    hot: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'category',
  });
  return category;
};