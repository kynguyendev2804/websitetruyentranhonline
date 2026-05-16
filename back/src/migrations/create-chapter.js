'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('chapter', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.INTEGER,
      },
      storyId: {
        type: Sequelize.STRING,
        references: {
          model: 'story',
          key: 'slug',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      view: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      img: {
        type: Sequelize.TEXT,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('chapter');
  }
};