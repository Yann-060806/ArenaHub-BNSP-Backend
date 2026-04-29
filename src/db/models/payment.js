"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    static associate(models) {
      Payment.belongsTo(models.Booking, {
        foreignKey: "bookingId",
        as: "booking",
      });
    }
  }

  Payment.init(
    {
      bookingId: DataTypes.INTEGER,

      status: {
        type: DataTypes.ENUM("pending", "paid", "failed"),
        defaultValue: "pending",
      },

      midtrans_order_id: DataTypes.STRING,
      midtrans_token: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: "Payment",
      tableName: "payment",
    },
  );

  return Payment;
};
