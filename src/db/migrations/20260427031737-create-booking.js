"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("booking", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },

      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "user",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      lapanganId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "lapangan",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      tanggal: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      jam_mulai: {
        type: Sequelize.TIME,
        allowNull: false,
      },

      jam_selesai: {
        type: Sequelize.TIME,
        allowNull: false,
      },

      total_harga: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      status: {
  type: Sequelize.ENUM("menunggu", "disetujui", "dibayar", "gagal", "ditolak", "dibatalkan", "selesai"),
  defaultValue: "menunggu",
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
    await queryInterface.dropTable("booking");
  },
};
