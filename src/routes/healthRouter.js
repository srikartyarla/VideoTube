import { healthCheck } from "../controllers/healthChecker.js";
import { Router } from "express";
const router = Router();
router.route("/").get(healthCheck);
export default router;
