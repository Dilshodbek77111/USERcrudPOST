const Joi = require('joi');

const postValidator = Joi.object({
    title: Joi.string()
        .trim()
        .required()
        .messages({
            "string.base": "title string bo‘lishi kerak!",
            "string.empty": "title bo‘sh bo‘lishi mumkin emas!",
            "any.required": "title kiritilishi majburiy!"
        }),

    description: Joi.string()
        .min(3)
        .trim()
        .required()
        .messages({
            "string.base": "description faqat string bo‘lishi kerak!",
            "string.empty": "description bo‘sh bo‘lishi mumkin emas!",
            "any.required": "description kiritilishi kerak!"
        }),

    userId: Joi.string()
        .trim()
        .required()
        .messages({
            "string.base": "userId string bo‘lishi kerak!",
            "string.empty": "userId bo‘sh bo‘lishi mumkin emas!",
            "any.required": "userId berish shart!"
        }),
});

module.exports = postValidator;
