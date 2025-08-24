import { Request, Response } from 'express';
import { AdminService } from '../services/adminService';
import { logger } from '../utils/logger';

class AdminController {
  async getDashboard(req: Request, res: Response) {
    try {
      const dashboardData = await AdminService.getDashboardData();
      return res.status(200).json(dashboardData);
    } catch (error) {
      logger.error('Error fetching admin dashboard', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const adminController = new AdminController();