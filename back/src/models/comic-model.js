'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class story extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      story.belongsToMany(models.category, {
        through: 'StoryCategory',
        // foreignKey: 'categoryId',
        // otherKey: 'storyId',
      });
      story.hasMany(models.StoryCategory, { sourceKey: 'id' })
      // chapter
      story.hasMany(models.chapter, { foreignKey: 'storyId', sourceKey: 'slug', onDelete: "cascade", onUpdate: "cascade" })
      // chapter
      story.hasOne(models.rankView, { sourceKey: 'id' })
      story.hasOne(models.slider, { sourceKey: 'id' })
      // cmt

      //slider

    }
  }
  story.init({
    name: DataTypes.STRING,
    slug: DataTypes.STRING,
    img: DataTypes.STRING,
    des: DataTypes.TEXT,
    like: DataTypes.INTEGER,
    avgLike: DataTypes.FLOAT,
    follow: DataTypes.INTEGER,
    // slider: DataTypes.INTEGER,
    // view: DataTypes.INTEGER,
    // viewDay: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'story',
  });
  return story;
};