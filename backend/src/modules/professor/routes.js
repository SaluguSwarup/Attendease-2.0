import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import { getClasses } from "./controller.js";

import {
    getProfessorDashboardController
} from "./controller.js";
const router=Router();
router.get(
    "/dashboard",
    authenticate,
    getProfessorDashboardController
);
router.get(
    "/classes",
    authenticate,
    getClasses
);

export default router;

