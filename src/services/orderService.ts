import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validateOrderRequest, validateOrderId } from '../validators/orderValidators';
import { Order, OrderStatus } from '../types/orderTypes';
import { logger } from '../utils/logger';

// Initialize PostgreSQL pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: Number(process.env.DB_PORT),
});

// Create a new order
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderRequest(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const { userId, items, total } = req.body;

    const result = await pool.query(
      'INSERT INTO Orders (user_id, items, total, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, items, total, OrderStatus.PENDING]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    logger.error('Error creating order:', err);
    next(err);
  }
};

// Get an order by ID
export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderId(req.params.id);
    if (error) return res.status(400).send(error.details[0].message);

    const result = await pool.query('SELECT * FROM Orders WHERE id = $1', [req.params.id]);

    if (result.rows.length === 0) return res.status(404).send('Order not found');

    res.json(result.rows[0]);
  } catch (err) {
    logger.error('Error retrieving order:', err);
    next(err);
  }
};

// Update an order status
export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderId(req.params.id);
    if (error) return res.status(400).send(error.details[0].message);

    const { status } = req.body;
    if (!Object.values(OrderStatus).includes(status)) {
      return res.status(400).send('Invalid status');
    }

    const result = await pool.query(
      'UPDATE Orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );

    if (result.rows.length === 0) return res.status(404).send('Order not found');

    res.json(result.rows[0]);
  } catch (err) {
    logger.error('Error updating order status:', err);
    next(err);
  }
};

// Delete an order
export const deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderId(req.params.id);
    if (error) return res.status(400).send(error.details[0].message);

    const result = await pool.query('DELETE FROM Orders WHERE id = $1 RETURNING *', [req.params.id]);

    if (result.rows.length === 0) return res.status(404).send('Order not found');

    res.json(result.rows[0]);
  } catch (err) {
    logger.error('Error deleting order:', err);
    next(err);
  }
};

// Middleware for order authentication and authorization
export const authenticateOrderRequest = (req: Request, res: Response, next: NextFunction) => {
  // Implement JWT or OAuth 2.0-based authentication logic here
  next();
};
