import Router from "express";
import { getMeController } from "../../controllers/auth/me.js";

const router = Router();

router.get("/", getMeController);

export default router;