import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

class AuthController {
  async login(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      const token = await AuthService.login(email, password);
      return res.status(200).json({ token });
    } catch (error) {
      logger.error('Login error', error);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
  }

  async register(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, password } = req.body;
    try {
      const user = await AuthService.register(name, email, password);
      return res.status(201).json(user);
    } catch (error) {
      logger.error('Registration error', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const authController = new AuthController();