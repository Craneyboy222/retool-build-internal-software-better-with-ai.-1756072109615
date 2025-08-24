import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken, checkRole } from '../middleware/auth';
import { OrderService } from '../services/orderService';
import { Order } from '../types/order';
import logger from '../utils/logger';

const router = express.Router();
const orderService = new OrderService();

// Middleware for error handling
const errorHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Create a new order
router.post(
  '/',
  verifyToken,
  checkRole(['admin', 'user']),
  body('productId').isUUID(),
  body('quantity').isInt({ gt: 0 }),
  errorHandler(async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const orderData: Order = req.body;
    logger.info('Creating a new order', { orderData });

    const order = await orderService.createOrder(orderData);
    res.status(201).json(order);
  })
);

// Retrieve all orders
router.get(
  '/',
  verifyToken,
  checkRole(['admin']),
  errorHandler(async (req: Request, res: Response) => {
    logger.info('Retrieving all orders');

    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  })
);

// Retrieve a specific order
router.get(
  '/:id',
  verifyToken,
  checkRole(['admin', 'user']),
  param('id').isUUID(),
  errorHandler(async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    logger.info('Retrieving order', { orderId: id });

    const order = await orderService.getOrderById(id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json(order);
  })
);

// Update a specific order
router.put(
  '/:id',
  verifyToken,
  checkRole(['admin']),
  param('id').isUUID(),
  body('quantity').optional().isInt({ gt: 0 }),
  errorHandler(async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const updateData: Partial<Order> = req.body;
    logger.info('Updating order', { orderId: id, updateData });

    const updatedOrder = await orderService.updateOrder(id, updateData);
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json(updatedOrder);
  })
);

// Delete a specific order
router.delete(
  '/:id',
  verifyToken,
  checkRole(['admin']),
  param('id').isUUID(),
  errorHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    logger.info('Deleting order', { orderId: id });

    const success = await orderService.deleteOrder(id);
    if (!success) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(204).send();
  })
);

export default router;
