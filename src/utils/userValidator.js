const Joi = require('joi');

const userValidator = Joi.object({
  username: Joi.string()
    .trim()
    .alphanum()
    .lowercase()
    .required()
    .messages({
      "string.base": "username string bo‘lishi kerak!",
      "string.empty": "username bo‘sh bo‘lishi mumkin emas!",
      "string.alphanum": "username faqat harf va raqamdan iborat bo‘lishi kerak!",
      "any.required": "username kiritilishi majburiy!"
    }),

  first_name: Joi.string()
    .min(3)
    .trim()
    .required()
    .messages({
      "string.base": "first_name faqat string bo‘lishi kerak!",
      "string.empty": "first_name bo‘sh bo‘lishi mumkin emas!",
      "any.required": "first_name kiritilishi kerak!"
    }),

  last_name: Joi.string()
    .min(3)
    .trim()
    .required()
    .messages({
      "string.base": "last_name faqat string bo‘lishi kerak!",
      "string.empty": "last_name bo‘sh bo‘lishi mumkin emas!",
      "any.required": "last_name kiritilishi kerak!"
    }),

  age: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      "number.base": "age raqam bo‘lishi kerak!",
      "number.positive": "age musbat son bo‘lishi kerak!",
      "any.required": "age kiritilishi kerak!"
    }),

  email: Joi.string()
    .email()
    .lowercase()
    .trim()
    .required()
    .messages({
      "string.base": "email faqat string bo‘lishi kerak!",
      "string.email": "email formati to‘g‘ri emas!",
      "string.empty": "email bo‘sh bo‘lishi mumkin emas!",
      "any.required": "email kiritilishi kerak!"
    }),

  gender: Joi.string()
    .trim()
    .valid('female', 'male')
    .required()
    .messages({
      'any.only': "gender faqat 'male' yoki 'female' bo‘lishi mumkin!",
      'any.required': 'gender kiritilishi shart!',
      'string.base': "gender matn ko‘rinishida bo‘lishi kerak!"
    }),

  password: Joi.string()
    .trim()
    .min(3)
    .max(15)
    .pattern(new RegExp('^(?=.*[A-Z])(?=.*[0-9])'))
    .required()
    .messages({
      'string.pattern.base': 'Parolda kamida 1 ta katta harf va 1 ta raqam bo‘lishi kerak!',
      'string.min': 'Parol kamida {#limit} belgidan iborat bo‘lishi kerak!',
      'string.max': 'Parol {#limit} belgidan oshmasligi kerak!',
      'string.empty': 'Parol bo‘sh bo‘lishi mumkin emas!',
      'any.required': 'Parol kiritilishi majburiy!'
    })
});

module.exports = userValidator;
