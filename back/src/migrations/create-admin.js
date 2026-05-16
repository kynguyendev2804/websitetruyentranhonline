'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // npx sequelize-cli db:migrate --name create-admin.js
  // npx sequelize- cli db: migrate--name  create - category.js
  // npx sequelize - cli db: migrate--name create - comic.js
  // npx sequelize - cli db: migrate--name create - chapter.js
  // npx sequelize - cli db: migrate--name create - slider.js
  // npx sequelize - cli db: migrate--name create - StoryCategory.js
  // npx sequelize - cli db: migrate--name create - rank.js

  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('admin', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      gmail: {
        type: Sequelize.STRING
      },
      name: {
        type: Sequelize.STRING
      },
      password: {
        type: Sequelize.STRING
      },
      role: {
        type: Sequelize.STRING,
        defaultValue: 'base',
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
    await queryInterface.dropTable('admin');
  }
};