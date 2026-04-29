const Joi = require("joi");

const createPaymentSchema = Joi.object({
  bookingId: Joi.number().required(),
  metode: Joi.string().valid("transfer", "ewallet", "cash"),
});

module.exports = { createPaymentSchema };