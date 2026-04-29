"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.Booking, {
        foreignKey: "userId",
        as: "booking",
      });
    }
  }

  User.init(
    {
      nama: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      role: {
        type: DataTypes.ENUM("admin", "user"),
        defaultValue: "user",
      },

      provinsi_id: DataTypes.STRING,
      kota_id: DataTypes.STRING,
      kecamatan_id: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "User",
      tableName: "user",
    },
  );

  return User;
};
