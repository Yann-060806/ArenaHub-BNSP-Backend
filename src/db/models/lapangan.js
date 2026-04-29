"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Lapangan extends Model {
    static associate(models) {
      Lapangan.hasMany(models.Booking, {
        foreignKey: "lapanganId",
        as: "booking",
      });
    }
  }

  Lapangan.init(
    {
      nama_lapangan: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      provinsi_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      kota_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      kecamatan_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      alamat: {
        type: DataTypes.TEXT,
      },

      harga: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      foto: {
        type: DataTypes.STRING,
      },
    },
    {
      sequelize,
      modelName: "Lapangan",
      tableName: "lapangan",
    },
  );

  return Lapangan;
};
