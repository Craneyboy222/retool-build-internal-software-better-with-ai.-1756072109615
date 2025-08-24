import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { ErrorHandler } from '../utils/errorHandler';

const pool = new Pool();

export const addReview = async (req: Request, res: Response, next: NextFunction) => {
  const { project_id, review, rating } = req.body;
  try {
    await pool.query('INSERT INTO Reviews (project_id, review, rating) VALUES ($1, $2, $3)', [project_id, review, rating]);
    res.status(201).json({ message: 'Review added successfully' });
  } catch (error) {
    next(new ErrorHandler(500, 'Failed to add review'));
  }
};
