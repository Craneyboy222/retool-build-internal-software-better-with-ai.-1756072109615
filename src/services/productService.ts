import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Project } from '../models/Project';
import { User } from '../models/User';
import { Component } from '../models/Component';
import { Integration } from '../models/Integration';
import { Analytics } from '../models/Analytics';
import { authenticateToken } from '../middleware/authenticate';
import { authorizeRole } from '../middleware/authorize';
import { Logger } from '../utils/logger';

// Product management service
export class ProductService {
  // Retrieve all projects
  public async getAllProjects(req: Request, res: Response, next: NextFunction) {
    try {
      const projects = await Project.findAll();
      return res.status(200).json(projects);
    } catch (error) {
      Logger.error('Error retrieving projects', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Create a new project
  public async createProject(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, description, ownerId } = req.body;
      const project = await Project.create({
        name,
        description,
        owner_id: ownerId
      });
      return res.status(201).json(project);
    } catch (error) {
      Logger.error('Error creating project', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Retrieve a specific project
  public async getProjectById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const project = await Project.findByPk(id);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      return res.status(200).json(project);
    } catch (error) {
      Logger.error('Error retrieving project', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Update a specific project
  public async updateProject(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { name, description } = req.body;

      const project = await Project.findByPk(id);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }

      project.name = name;
      project.description = description;
      await project.save();

      return res.status(200).json(project);
    } catch (error) {
      Logger.error('Error updating project', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Delete a specific project
  public async deleteProject(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const project = await Project.findByPk(id);
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      await project.destroy();
      return res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting project', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}

// Middleware for authentication and authorization
ProductService.prototype.createProject = [
  authenticateToken,
  authorizeRole(['admin', 'project-manager']),
  ProductService.prototype.createProject
];

ProductService.prototype.updateProject = [
  authenticateToken,
  authorizeRole(['admin', 'project-manager']),
  ProductService.prototype.updateProject
];

ProductService.prototype.deleteProject = [
  authenticateToken,
  authorizeRole(['admin']),
  ProductService.prototype.deleteProject
];
