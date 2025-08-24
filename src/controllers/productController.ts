import { Request, Response } from 'express';
import { ProjectService } from '../services/projectService';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

class ProjectController {
  async getProjects(req: Request, res: Response) {
    try {
      const projects = await ProjectService.getAllProjects();
      return res.status(200).json(projects);
    } catch (error) {
      logger.error('Error fetching projects', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async createProject(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, description, ownerId } = req.body;
    try {
      const project = await ProjectService.createProject(name, description, ownerId);
      return res.status(201).json(project);
    } catch (error) {
      logger.error('Error creating project', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async updateProject(req: Request, res: Response) {
    const { id } = req.params;
    const { name, description } = req.body;
    try {
      const updatedProject = await ProjectService.updateProject(id, name, description);
      if (!updatedProject) {
        return res.status(404).json({ error: 'Project not found' });
      }
      return res.status(200).json(updatedProject);
    } catch (error) {
      logger.error('Error updating project', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async deleteProject(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const deleted = await ProjectService.deleteProject(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Project not found' });
      }
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting project', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const projectController = new ProjectController();