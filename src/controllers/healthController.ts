import { Request, Response } from 'express';

class HealthController {
  async check(req: Request, res: Response) {
    return res.status(200).json({ status: 'Healthy' });
  }
}

export const healthController = new HealthController();