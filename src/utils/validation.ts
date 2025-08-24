import { body, validationResult } from 'express-validator';

export const validateUserCreation = [
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  body('name').not().isEmpty()
];

export const validateProjectCreation = [
  body('name').not().isEmpty(),
  body('description').isString()
];

export const checkValidationResults = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
