import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";

import{
    getProfessorProfileController,
    updateProfessorProfileController,
    getDashboardController,

    getClassesController,
    getClassController,
    createClassController,

    createSessionController,
    getSessionHistoryController,
    getSessionController,

    markManualAttendanceController,
    getSessionAttendanceController,
    getClassAttendanceController,
    getStudentAttendanceController,
    getAttendanceRegisterController,

    getDashboardAnalyticsController,
    getClassAnalyticsController,
    getStudentAnalyticsController,
    getLowAttendanceStudentsController,
    getAttendanceDistributionController
} from "./professor.controller.js";

import{
    updateProfessorProfileSchema,
    createClassSchema,
    createSessionSchema,
    markManualAttendanceSchema
}from "./professor.validator.js";

const router=Router();

router.use(authenticate);

/* Profile */
router.get("/me",getProfessorProfileController);
router.patch("/me",validate(updateProfessorProfileSchema),updateProfessorProfileController);

/* Dashboard */
router.get("/dashboard",getDashboardController);

/* Classes */
router.get("/classes",getClassesController);
router.get("/classes/:classId",getClassController);
router.post("/classes",validate(createClassSchema),createClassController);

/* Sessions */
router.post("/sessions",validate(createSessionSchema),createSessionController);
router.get("/sessions",getSessionHistoryController);
router.get("/sessions/:sessionId",getSessionController);

/* Attendance */
router.post("/attendance/manual",validate(markManualAttendanceSchema),markManualAttendanceController);
router.get("/attendance/session/:sessionId",getSessionAttendanceController);
router.get("/attendance/class/:classId",getClassAttendanceController);
router.get("/attendance/student/:studentId",getStudentAttendanceController);
router.get("/attendance/register/:classId",getAttendanceRegisterController);

/* Analytics */
router.get("/analytics/dashboard",getDashboardAnalyticsController);
router.get("/analytics/class/:classId",getClassAnalyticsController);
router.get("/analytics/student/:classId/:studentId",getStudentAnalyticsController);
router.get("/analytics/low-attendance/:classId",getLowAttendanceStudentsController);
router.get("/analytics/distribution/:classId",getAttendanceDistributionController);

export default router;