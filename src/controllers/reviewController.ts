import { Request, Response } from 'express';
import { AnalyticsService } from '../services/analyticsService';
import { logger } from '../utils/logger';

class AnalyticsController {
  async getAnalytics(req: Request, res: Response) {
    const { projectId } = req.query;
    try {
      const analytics = await AnalyticsService.getAnalyticsByProjectId(projectId as string);
      return res.status(200).json(analytics);
    } catch (error) {
      logger.error('Error fetching analytics', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const analyticsController = new AnalyticsController();