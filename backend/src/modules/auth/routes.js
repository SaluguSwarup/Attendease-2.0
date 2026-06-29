import { Router } from "express";
import { loginController,logoutController,meController } from "./controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { loginSchema } from "./validator.js";
const router = Router();
router.post(
    "/login",
    validate(loginSchema),
    loginController
);
router.post(
    "/logout",
    authenticate,
    logoutController
);
router.get(
    "/me",
    authenticate,
    meController
);
export default router;