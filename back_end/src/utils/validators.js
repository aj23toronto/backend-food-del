const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string().optional(),
  role: Joi.string().valid('student','vendor','admin').optional()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const foodCreateSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(''),
  price: Joi.number().positive().required(),
  category: Joi.string().optional(),
  image: Joi.string().optional(),
  available: Joi.boolean().optional()
});

const orderCreateSchema = Joi.object({
  items: Joi.array().items(Joi.object({
    food: Joi.string().required(),
    qty: Joi.number().integer().min(1).required()
  })).min(1).required(),
  address: Joi.string().required(),
  paymentMethod: Joi.string().valid('COD','MOCK_PAY').default('COD')
});

module.exports = {
  registerSchema, loginSchema, foodCreateSchema, orderCreateSchema
};
