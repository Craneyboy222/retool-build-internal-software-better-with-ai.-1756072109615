import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { promisify } from 'util';

const pool = new Pool();

const SECRET_KEY = process.env.JWT_SECRET_KEY || 'your-secret-key';
const TOKEN_EXPIRATION = '1h';

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

class AuthService {
  static async register(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password || !role) {
        res.status(400).json({ message: 'All fields are required.' });
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const client = await pool.connect();
      const result = await client.query(
        'INSERT INTO Users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
        [name, email, hashedPassword, role]
      );
      client.release();

      res.status(201).json({ userId: result.rows[0].id });
    } catch (error) {
      console.error('Error during registration:', error);
      res.status(500).json({ message: 'Internal server error.' });
    }
  }

  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ message: 'Email and password are required.' });
        return;
      }

      const client = await pool.connect();
      const result = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
      client.release();

      const user: User = result.rows[0];

      if (!user || !(await bcrypt.compare(password, user.password))) {
        res.status(401).json({ message: 'Invalid email or password.' });
        return;
      }

      const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: TOKEN_EXPIRATION });

      res.status(200).json({ token });
    } catch (error) {
      console.error('Error during login:', error);
      res.status(500).json({ message: 'Internal server error.' });
    }
  }

  static async verifyToken(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        res.status(401).json({ message: 'Authorization header missing.' });
        return;
      }

      const token = authHeader.split(' ')[1];
      const decoded = await promisify(jwt.verify)(token, SECRET_KEY);

      req.user = decoded;
      next();
    } catch (error) {
      console.error('Token verification failed:', error);
      res.status(401).json({ message: 'Invalid token.' });
    }
  }
}

export default AuthService;
