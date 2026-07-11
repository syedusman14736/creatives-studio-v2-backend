import express from "express";
import { getPortfolios } from "../controllers/fetchPortfolioController.js";

const router = express.Router();

router.get("/portfolios", getPortfolios);

export default router;