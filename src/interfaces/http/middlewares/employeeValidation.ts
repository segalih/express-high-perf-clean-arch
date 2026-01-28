import Joi from 'joi';

export const createEmployeeSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    position: Joi.string().required(),
    department: Joi.string().required(),
    status: Joi.string().valid('active', 'inactive').default('active'),
});

export const updateEmployeeSchema = Joi.object({
    name: Joi.string(),
    email: Joi.string().email(),
    phone: Joi.string(),
    position: Joi.string(),
    department: Joi.string(),
    status: Joi.string().valid('active', 'inactive'),
});
