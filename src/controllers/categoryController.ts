import { Request, Response } from 'express';
import { IntegrationService } from '../services/integrationService';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

class IntegrationController {
  async getIntegrations(req: Request, res: Response) {
    const { projectId } = req.query;
    try {
      const integrations = await IntegrationService.getIntegrationsByProjectId(projectId as string);
      return res.status(200).json(integrations);
    } catch (error) {
      logger.error('Error fetching integrations', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async addIntegration(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { projectId, type, configuration } = req.body;
    try {
      const integration = await IntegrationService.addIntegration(projectId, type, configuration);
      return res.status(201).json(integration);
    } catch (error) {
      logger.error('Error adding integration', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const integrationController = new IntegrationController();