import { body } from 'express-validator';

export const userValidationRules = [
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
];

export const projectValidationRules = [
  body('name').notEmpty().withMessage('Project name is required')
];