import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User, Project, Component, Integration, Analytics } from '../models'; // Assuming models are defined
import { verifyAdminToken } from '../middleware/authMiddleware'; // Middleware to verify admin tokens
import { logger } from '../utils/logger'; // Utility to handle logging

const router = express.Router();

// Middleware for error handling
const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Admin authentication
router.post('/login', [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], asyncHandler(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Invalid login request', { errors: errors.array() });
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  const user = await User.findOne({ where: { email, role: 'admin' } });
  if (!user || !user.validatePassword(password)) {
    logger.warn('Failed admin login attempt', { email });
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  logger.info('Admin logged in', { userId: user.id });
  res.json({ token });
}));

// Example admin route to manage users
router.get('/users', verifyAdminToken, asyncHandler(async (req: Request, res: Response) => {
  const users = await User.findAll();
  logger.info('Fetched all users', { count: users.length });
  res.json(users);
}));

router.delete('/users/:id', [
  verifyAdminToken,
  param('id').isInt()
], asyncHandler(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Invalid delete user request', { errors: errors.array() });
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;
  const user = await User.findByPk(id);
  if (!user) {
    logger.warn('User not found for deletion', { userId: id });
    return res.status(404).json({ message: 'User not found' });
  }

  await user.destroy();
  logger.info('User deleted', { userId: id });
  res.status(204).send();
}));

// Admin route to view logs
router.get('/logs', verifyAdminToken, asyncHandler(async (req: Request, res: Response) => {
  const logs = await fetchLogs(); // Assuming `fetchLogs` is a function to get logs
  logger.info('Logs retrieved');
  res.json(logs);
}));

export default router;
