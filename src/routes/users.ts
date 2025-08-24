import express from 'express';
import { body, param, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { User, Role } from '../types';

const router = express.Router();

// PostgreSQL pool setup
const pool = new Pool();

// Utility function to handle errors
const handleErrors = (res: express.Response, error: Error) => {
  console.error(error);
  return res.status(500).json({ error: 'Internal Server Error' });
};

// User registration
router.post(
  '/register',
  [
    body('name').isString().notEmpty(),
    body('email').isEmail(),
    body('password').isString().isLength({ min: 6 }),
    body('role').isIn([Role.USER, Role.ADMIN]),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, role } = req.body;

    try {
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO Users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
        [name, email, hashedPassword, role]
      );

      const user: User = result.rows[0];
      res.status(201).json({ user });
    } catch (error) {
      handleErrors(res, error);
    }
  }
);

// User login
router.post(
  '/login',
  [body('email').isEmail(), body('password').isString()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const result = await pool.query(
        'SELECT * FROM Users WHERE email = $1',
        [email]
      );

      const user: User = result.rows[0];
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const accessToken = jwt.sign(
        { sub: user.id, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: '1h' }
      );

      res.json({ accessToken });
    } catch (error) {
      handleErrors(res, error);
    }
  }
);

// Get user details
router.get(
  '/:id',
  authenticateToken,
  authorizeRoles(Role.ADMIN),
  [param('id').isUUID()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;

    try {
      const result = await pool.query('SELECT id, name, email, role FROM Users WHERE id = $1', [id]);

      const user: User = result.rows[0];
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json({ user });
    } catch (error) {
      handleErrors(res, error);
    }
  }
);

// Update user role
router.put(
  '/:id/role',
  authenticateToken,
  authorizeRoles(Role.ADMIN),
  [param('id').isUUID(), body('role').isIn([Role.USER, Role.ADMIN])],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { role } = req.body;

    try {
      const result = await pool.query('UPDATE Users SET role = $1 WHERE id = $2 RETURNING id, name, email, role', [role, id]);

      const user: User = result.rows[0];
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json({ user });
    } catch (error) {
      handleErrors(res, error);
    }
  }
);

export default router;
