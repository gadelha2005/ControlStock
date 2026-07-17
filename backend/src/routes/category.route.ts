import { Router } from "express";
import * as categoryController from '../controllers/category.controller';
import { authMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/require-role.middleware";
const router = Router();

router.get('/', authMiddleware, categoryController.list);
router.get('/:id', authMiddleware, categoryController.getById);
router.post('/', authMiddleware, requireRole('ADMIN'), categoryController.create);
router.put('/:id', authMiddleware, requireRole('ADMIN'), categoryController.update);
router.delete('/:id', authMiddleware, requireRole('ADMIN'), categoryController.remove);

export default router;