import Joi from "joi";

export const createBookingSchema = Joi.object({
  roomId: Joi.number().integer().positive().required().messages({
    "number.base": "Xona ID raqam bo‘lishi kerak",
    "number.integer": "Xona ID butun son bo‘lishi kerak",
    "number.positive": "Xona ID musbat son bo‘lishi kerak",
    "any.required": "roomId maydoni majburiy",
  }),
  customerName: Joi.string().min(3).max(50).required().messages({
    "string.empty": "Mijoz ismi bo‘sh bo‘lishi mumkin emas",
    "string.min": "Mijoz ismi kamida 3 belgidan iborat bo‘lishi kerak",
    "any.required": "customerName maydoni majburiy",
  }),
  checkIn: Joi.date().iso().required().messages({
    "date.format": "checkIn ISO formatida bo‘lishi kerak (YYYY-MM-DD)",
    "any.required": "checkIn maydoni majburiy",
  }),
  checkOut: Joi.date().iso().greater(Joi.ref("checkIn")).required().messages({
    "date.format": "checkOut ISO formatida bo‘lishi kerak (YYYY-MM-DD)",
    "date.greater": "checkOut sanasi checkIn sanasidan keyin bo‘lishi kerak",
    "any.required": "checkOut maydoni majburiy",
  }),
})
  .unknown(false)
  .messages({
    "object.unknown": "{#label} maydonini yuborish mumkin emas",
  });

export const updateBookingSchema = Joi.object({
  roomId: Joi.number().integer().positive(),
  customerName: Joi.string().min(3).max(50),
  checkIn: Joi.date().iso(),
  checkOut: Joi.date().iso().greater(Joi.ref("checkIn")),
})
  .min(1)
  .unknown(false)
  .messages({
    "object.min": "Yangilash uchun kamida bitta maydon yuborilishi shart",
    "object.unknown": "{#label} maydonini yuborish mumkin emas",
  });

export const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    "number.base": "ID raqam bo‘lishi kerak",
    "number.integer": "ID butun son bo‘lishi kerak",
    "number.positive": "ID musbat son bo‘lishi kerak",
    "any.required": "ID ko‘rsatilishi shart",
  }),
});
export const filterRoomSchema = Joi.object({
  type: Joi.string()
    .valid("all", "Standard Single", "Double Luxury", "Family Suite")
    .optional(),
  minPrice: Joi.number().min(0).optional(),
  maxPrice: Joi.number().min(0).optional(),
  search: Joi.string().allow("").optional(),
});
