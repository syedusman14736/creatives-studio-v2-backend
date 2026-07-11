import express from "express";
import upload from "../middleware/upload.js";
import auth from "../middleware/auth.js";
import { createPortfolio } from "../controllers/portfolioController.js";

const router = express.Router();

router.post(
    "/portfolios",
    auth,
    upload.single("image"),
    createPortfolio
);

export default router;