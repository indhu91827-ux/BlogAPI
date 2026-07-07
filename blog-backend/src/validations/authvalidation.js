// Validation schemas for user registration and login using Joi
const Joi = require("joi");
// Define the validation schema for user registration
const registerSchema = Joi.object({
  username: Joi.string()
    .min(3)
    .max(30)
    .required(),

  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .min(6)
    .required(),
});
// Define the validation schema for user login
const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .required(),
});
// Export the validation schemas for use in other parts of the application
module.exports = {
  registerSchema,
  loginSchema,
};