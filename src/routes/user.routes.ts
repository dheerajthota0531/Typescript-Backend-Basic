import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { validateUserData } from '../middleware/validation';

const router = Router();

router.post('/', validateUserData, userController.createUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;