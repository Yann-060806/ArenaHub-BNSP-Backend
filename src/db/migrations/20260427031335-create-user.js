"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("user", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      nama: {
        type: Sequelize.STRING(100),
      },

      email: {
        type: Sequelize.STRING(50),
        unique: true,
      },

      password: {
        type: Sequelize.STRING,
      },

      role: {
        type: Sequelize.ENUM("admin", "user"),
        defaultValue: "user",
      },

      provinsi_id: {
        type: Sequelize.STRING,
      },

      kota_id: {
        type: Sequelize.STRING,
      },

      kecamatan_id: {
        type: Sequelize.STRING,
      },

      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },

      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("user");
  },
};
