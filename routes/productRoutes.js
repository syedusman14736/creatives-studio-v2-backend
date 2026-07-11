import express from "express";
import upload from "../middleware/upload.js";
import auth from "../middleware/auth.js";
import { createProduct } from "../controllers/productController.js";

const router = express.Router();

router.post(
    "/products",
    auth,
    upload.single("image"),
    createProduct
);

export default router;