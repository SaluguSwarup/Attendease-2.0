import {
    getProfessorProfile,
    editProfessorProfile,
    getDashboard,
    getClasses,
    getClass
} from "./professor.service.js";

/* -------------------------------------------------------------------------- */
/*                                   PROFILE                                  */
/* -------------------------------------------------------------------------- */

export async function getProfessorProfileController(req, res, next) {

    try {

        const professor = await getProfessorProfile(req.user.id);

        res.status(200).json({
            success: true,
            message: "Professor profile fetched successfully.",
            data: professor
        });

    } catch (error) {
        next(error);
    }

}


export async function updateProfessorProfileController(req, res, next) {

    try {

        const professor = await editProfessorProfile(
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Professor profile updated successfully.",
            data: professor
        });

    } catch (error) {
        next(error);
    }

}



/* -------------------------------------------------------------------------- */
/*                                  DASHBOARD                                 */
/* -------------------------------------------------------------------------- */

export async function getDashboardController(req, res, next) {

    try {

        const dashboard = await getDashboard(req.user.id);

        res.status(200).json({
            success: true,
            message: "Dashboard fetched successfully.",
            data: dashboard
        });

    } catch (error) {
        next(error);
    }

}



/* -------------------------------------------------------------------------- */
/*                                   CLASSES                                  */
/* -------------------------------------------------------------------------- */

export async function getClassesController(req, res, next) {

    try {

        const classes = await getClasses(req.user.id);

        res.status(200).json({
            success: true,
            message: "Classes fetched successfully.",
            data: classes
        });

    } catch (error) {
        next(error);
    }

}


export async function getClassController(req, res, next) {

    try {

        const classroom = await getClass(
            req.user.id,
            Number(req.params.classId)
        );

        res.status(200).json({
            success: true,
            message: "Class fetched successfully.",
            data: classroom
        });

    } catch (error) {
        next(error);
    }

}


export async function createClassController(req, res, next) {

    try {

        const classroom = await createProfessorClass(
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Class created successfully.",
            data: classroom
        });

    } catch (error) {
        next(error);
    }

}



/* -------------------------------------------------------------------------- */
/*                                   SESSION                                  */
/* -------------------------------------------------------------------------- */

export async function createSessionController(req, res, next) {

    try {

        const session = await createAttendanceSession(
            req.user.id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Attendance session created successfully.",
            data: session
        });

    } catch (error) {
        next(error);
    }

}


export async function getActiveSessionsController(req, res, next) {

    try {

        const sessions = await getActiveSessions(req.user.id);

        res.status(200).json({
            success: true,
            message: "Active sessions fetched successfully.",
            data: sessions
        });

    } catch (error) {
        next(error);
    }

}


export async function getSessionHistoryController(req, res, next) {

    try {

        const sessions = await getSessionHistory(req.user.id);

        res.status(200).json({
            success: true,
            message: "Session history fetched successfully.",
            data: sessions
        });

    } catch (error) {
        next(error);
    }

}


export async function getSessionController(req, res, next) {

    try {

        const session = await getSession(
            req.user.id,
            Number(req.params.sessionId)
        );

        res.status(200).json({
            success: true,
            message: "Session fetched successfully.",
            data: session
        });

    } catch (error) {
        next(error);
    }

}


export async function closeSessionController(req, res, next) {

    try {

        const session = await closeAttendanceSession(
            req.user.id,
            Number(req.params.sessionId)
        );

        res.status(200).json({
            success: true,
            message: "Session closed successfully.",
            data: session
        });

    } catch (error) {
        next(error);
    }

}


import{
    markManualAttendanceService,
    getSessionAttendanceService,
    getClassAttendanceService,
    getStudentAttendanceService,
    getAttendanceRegisterService,
    getDashboardAnalyticsService,
    getClassAnalyticsService,
    getStudentAnalyticsService,
    getLowAttendanceStudentsService,
    getAttendanceDistributionService
} from "./professor.service.js";

export async function markManualAttendanceController(req,res,next){
    try{
        const attendance=await markManualAttendanceService(req.user.id,req.body);
        res.status(201).json({
            success:true,
            message:"Attendance marked successfully.",
            data:attendance
        });
    }catch(err){next(err);}
}

export async function getSessionAttendanceController(req,res,next){
    try{
        const attendance=await getSessionAttendanceService(req.user.id,Number(req.params.sessionId));
        res.status(200).json({
            success:true,
            message:"Session attendance fetched successfully.",
            data:attendance
        });
    }catch(err){next(err);}
}

export async function getClassAttendanceController(req,res,next){
    try{
        const attendance=await getClassAttendanceService(req.user.id,Number(req.params.classId));
        res.status(200).json({
            success:true,
            message:"Class attendance fetched successfully.",
            data:attendance
        });
    }catch(err){next(err);}
}

export async function getStudentAttendanceController(req,res,next){
    try{
        const attendance=await getStudentAttendanceService(req.user.id,Number(req.params.studentId));
        res.status(200).json({
            success:true,
            message:"Student attendance fetched successfully.",
            data:attendance
        });
    }catch(err){next(err);}
}

export async function getAttendanceRegisterController(req,res,next){
    try{
        const register=await getAttendanceRegisterService(req.user.id,Number(req.params.classId));
        res.status(200).json({
            success:true,
            message:"Attendance register fetched successfully.",
            data:register
        });
    }catch(err){next(err);}
}

export async function getDashboardAnalyticsController(req,res,next){
    try{
        const analytics=await getDashboardAnalyticsService(req.user.id);
        res.status(200).json({
            success:true,
            message:"Dashboard analytics fetched successfully.",
            data:analytics
        });
    }catch(err){next(err);}
}

export async function getClassAnalyticsController(req,res,next){
    try{
        const analytics=await getClassAnalyticsService(req.user.id,Number(req.params.classId));
        res.status(200).json({
            success:true,
            message:"Class analytics fetched successfully.",
            data:analytics
        });
    }catch(err){next(err);}
}

export async function getStudentAnalyticsController(req,res,next){
    try{
        const analytics=await getStudentAnalyticsService(
            req.user.id,
            Number(req.params.classId),
            Number(req.params.studentId)
        );
        res.status(200).json({
            success:true,
            message:"Student analytics fetched successfully.",
            data:analytics
        });
    }catch(err){next(err);}
}

export async function getLowAttendanceStudentsController(req,res,next){
    try{
        const threshold=req.query.threshold?Number(req.query.threshold):75;
        const analytics=await getLowAttendanceStudentsService(
            req.user.id,
            Number(req.params.classId),
            threshold
        );
        res.status(200).json({
            success:true,
            message:"Low attendance students fetched successfully.",
            data:analytics
        });
    }catch(err){next(err);}
}

export async function getAttendanceDistributionController(req,res,next){
    try{
        const distribution=await getAttendanceDistributionService(
            req.user.id,
            Number(req.params.classId)
        );
        res.status(200).json({
            success:true,
            message:"Attendance distribution fetched successfully.",
            data:distribution
        });
    }catch(err){next(err);}
}

