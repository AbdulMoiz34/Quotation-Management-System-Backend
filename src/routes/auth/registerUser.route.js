import { Router } from "express";
import registerUserController from "../../controllers/auth/registerUser.js";

const router = Router();
router.post("/", registerUserController);

export default router;