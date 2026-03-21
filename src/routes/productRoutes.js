import { Router } from "express";
import { getProducts, creatProduct } from "../controllers/productController.js"

const router = Router();

router.get("/", getProducts);

router.post("/", creatProduct);

export default router;