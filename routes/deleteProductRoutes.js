import express from "express";
import { deleteProduct } from "../controllers/deleteProductController.js";
import auth from "../middleware/auth.js";
const router = express.Router();

router.delete("/:id", auth, deleteProduct);

export default router;