import { Router } from "express";
import { getProducts, creataProduct } from "../controllers/productController.js"

const router = Router();

router.get("/", getProducts);

router.post("/", creataProduct);

export default router;