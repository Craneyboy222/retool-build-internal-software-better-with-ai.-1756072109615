import { Request, Response, NextFunction } from 'express';
import { User } from '../models/user';

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user: User = req.user;
  if (user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};

export const manageRoles = async (req: Request, res: Response) => {
  const { userId, role } = req.body;
  try {
    await User.update({ role }, { where: { id: userId } });
    res.status(200).json({ message: 'Role updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};