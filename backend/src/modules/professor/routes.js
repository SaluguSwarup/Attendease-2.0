import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import {
    getProfessorDashboardController,
    getClasses,
    getClass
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
router.get(
    "/classes/:id",
    authenticate,
    getClass
);


export default router;

