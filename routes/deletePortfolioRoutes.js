import express from "express";
import { deletePortfolio } from "../controllers/deletePortfolioController.js";
import auth from "../middleware/auth.js";
const router = express.Router();

router.delete("/:id", auth, deletePortfolio);

export default router;