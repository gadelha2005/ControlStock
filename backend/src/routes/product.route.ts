import { Router } from "express";
import * as productController from '../controllers/product.controller';
import { authMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/require-role.middleware";

const router = Router();

router.get('/' , authMiddleware , productController.list);
router.get('/:id' , authMiddleware , productController.getById);
router.post('/' , authMiddleware , requireRole('ADMIN') , productController.create);
router.put('/:id' , authMiddleware , requireRole('ADMIN') , productController.update);
router.delete('/:id' , authMiddleware , requireRole('ADMIN') , productController.remove);

export default router