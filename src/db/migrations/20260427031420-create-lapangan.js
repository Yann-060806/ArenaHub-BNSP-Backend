"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("lapangan", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      nama_lapangan: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      provinsi_id: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      kota_id: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      kecamatan_id: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      alamat: {
        type: Sequelize.TEXT,
      },

      harga: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      foto: {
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
    await queryInterface.dropTable("lapangan");
  },
};
