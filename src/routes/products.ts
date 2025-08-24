import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRole } from '../middleware/auth';
import { Project } from '../models/Project';
import { Logger } from '../utils/logger';

const router = express.Router();

// Logger instance
const logger = new Logger('ProductRoutes');

// GET /api/projects - Retrieve all projects
router.get('/', authenticateJWT, authorizeRole(['admin', 'user']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (error) {
    logger.error('Error retrieving projects', error);
    next(error);
  }
});

// POST /api/projects - Create a new project
router.post('/',[authenticateJWT, authorizeRole(['admin']),
  check('name').notEmpty().withMessage('Project name is required'),
  check('description').isString(),
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, description } = req.body;
    const ownerId = req.user.id;
    const project = await Project.create({ name, description, owner_id: ownerId });
    res.status(201).json(project);
  } catch (error) {
    logger.error('Error creating project', error);
    next(error);
  }
});

// GET /api/projects/:id - Retrieve a specific project
router.get('/:id', authenticateJWT, authorizeRole(['admin', 'user']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    logger.error('Error retrieving project', error);
    next(error);
  }
});

// PUT /api/projects/:id - Update a specific project
router.put('/:id', [authenticateJWT, authorizeRole(['admin']),
  check('name').optional().isString(),
  check('description').optional().isString()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const { name, description } = req.body;
    await project.update({ name, description });
    res.json(project);
  } catch (error) {
    logger.error('Error updating project', error);
    next(error);
  }
});

// DELETE /api/projects/:id - Delete a specific project
router.delete('/:id', authenticateJWT, authorizeRole(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await project.destroy();
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting project', error);
    next(error);
  }
});

export default router;