import express from "express";
import auth from "../middleware/auth.js";
import { validateToken } from "../controllers/validateController.js";

const router = express.Router();

router.get("/token", auth, validateToken);

export default router;