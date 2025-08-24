import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { ErrorHandler } from '../utils/errorHandler';

const pool = new Pool();

export const getAllCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await pool.query('SELECT * FROM Categories');
    res.status(200).json(result.rows);
  } catch (error) {
    next(new ErrorHandler(500, 'Failed to retrieve categories'));
  }
};
