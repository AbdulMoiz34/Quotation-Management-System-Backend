import registerRoute from "./register.route.js";
import loginRoute from "./login.route.js";
import logoutRoute from "./logout.route.js";
import meRoute from "./me.route.js";
import auth from "../../middlewares/auth.js";
import registerUserRoute from "./registerUser.route.js"

import { Router } from "express";

const router = Router();

router.use("/register", registerRoute);
router.use("/login", loginRoute);
router.use("/logout", logoutRoute);
router.use("/me", auth, meRoute);
router.use("/registerUser", auth, registerUserRoute);

export default router;