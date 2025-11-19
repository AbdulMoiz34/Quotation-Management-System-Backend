import { Router } from "express";
import authRoutes from "../routes/auth/index.js";
import adminRoutes from "../routes/admin/index.js";
import authMiddleware from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";

const router = Router();

router.get("/", (req, res) => {
    res.status(200).send("Server is running");
})

router.use("/auth", authRoutes);
router.use("/admin", authMiddleware, authorize("admin"), adminRoutes);

export default router;