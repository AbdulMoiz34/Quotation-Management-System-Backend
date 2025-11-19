import { Router } from "express";
import logoutController from "../../controllers/auth/logout.js";

const router = Router();
router.post("/", logoutController);

export default router;