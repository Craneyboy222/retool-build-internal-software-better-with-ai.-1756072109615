import { Request, Response } from 'express';
import { ComponentService } from '../services/componentService';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

class ComponentController {
  async getComponents(req: Request, res: Response) {
    const { projectId } = req.query;
    try {
      const components = await ComponentService.getComponentsByProjectId(projectId as string);
      return res.status(200).json(components);
    } catch (error) {
      logger.error('Error fetching components', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async addComponent(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { projectId, type, properties } = req.body;
    try {
      const component = await ComponentService.addComponent(projectId, type, properties);
      return res.status(201).json(component);
    } catch (error) {
      logger.error('Error adding component', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const componentController = new ComponentController();