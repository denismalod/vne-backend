import express, { Router } from 'express';
import { getProducts, getProductById, createProduct } from '../controllers/product.controller';

const router: Router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);

export default router;
