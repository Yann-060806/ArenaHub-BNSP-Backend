"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate(models) {
      Booking.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
      });

      Booking.belongsTo(models.Lapangan, {
        foreignKey: "lapanganId",
        as: "lapangan",
      });

      Booking.hasOne(models.Payment, {
        foreignKey: "bookingId",
        as: "payment",
      });
    }
  }

  Booking.init(
    {
      userId: DataTypes.INTEGER,
      lapanganId: DataTypes.INTEGER,

      tanggal: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },

      jam_mulai: {
        type: DataTypes.TIME,
        allowNull: false,
      },

      jam_selesai: {
        type: DataTypes.TIME,
        allowNull: false,
      },

      total_harga: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

status: {
  type: DataTypes.ENUM(
    "menunggu",
    "disetujui",
    "dibayar", 
    "gagal",   
    "ditolak",
    "dibatalkan",
    "selesai"
  ),
  defaultValue: "menunggu",
},

    },
    {
      sequelize,
      modelName: "Booking",
      tableName: "booking",
    },
  );

  return Booking;
};
