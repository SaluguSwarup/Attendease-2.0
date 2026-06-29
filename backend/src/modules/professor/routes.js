import { Router } from "express";
import { authenticate } from "../auth/middleware.js";
import {
    getProfessorDashboardController
} from "./controller.js";
const router=Router();
router.get(
    "/dashboard",
    authenticate,
    getProfessorDashboardController
);
export default router;