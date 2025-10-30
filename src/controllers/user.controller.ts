import { Request, Response } from 'express';
import { UserService } from '../services/user.services';
import { asyncHandler } from '../middleware/asynchandler';
import { AuthRequest } from '../types/express';

const userService = new UserService();

export const userController = {
  // Create user
  createUser: asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.createUser(req.body);
    
    res.status(201).json({
      success: true,
      data: user
    });
  }),

  // Get all users
  getUsers: asyncHandler(async (req: Request, res: Response) => {
    const users = await userService.getAllUsers();
    
    res.json({
      success: true,
      count: users.length,
      data: users
    });
  }),

  // Get single user
  getUser: asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.getUserById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  }),

  // Update user
  updateUser: asyncHandler(async (req: AuthRequest, res: Response) => {
    const user = await userService.updateUser(req.params.id, req.body);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  }),

  // Delete user
  deleteUser: asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.deleteUser(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  })
};