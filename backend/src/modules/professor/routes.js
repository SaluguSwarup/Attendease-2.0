import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import {
    getProfessorDashboardController,
    getClasses,
    getClass,
    getSessions,
    getAttendance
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

router.get(
    "/classes/:id/sessions",
    authenticate,
    getSessions
);

router.get(
    "/classes/:classId/sessions/:sessionId",
    authenticate,
    getAttendance
);


export default router;

