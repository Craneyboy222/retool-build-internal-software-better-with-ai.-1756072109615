import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';

export const securityMiddleware = (app) => {
  app.use(helmet());
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });
};