import {
    findProfessorById,
    updateProfessorProfile,
    getProfessorDashboard,
    findProfessorClasses,
    findProfessorClassById,

    findCourseById,
    findProfessorClass,
    createClass,
    findClassById,

    findActiveSessionByClass,
    createSession,
    findActiveSessions,
    findSessionHistory,
    findSessionById,
    closeSession

} from "./professor.repository.js";



import {
    findSessionById,
    findEnrollment,
    findAttendance,
    markManualAttendance,
    findAttendanceBySession,
    findAttendanceByClass,
    findStudentAttendance,
    findAttendanceRegister
} from "./professor.repository.js";


import {
    getDashboardAnalytics,
    getClassAnalytics,
    getStudentAnalytics,
    findLowAttendanceStudents,
    getAttendanceDistribution
} from "./professor.repository.js";

import { NotFoundError } from "../../errors/NotFoundError.js";

import { NotFoundError } from "../../errors/NotFoundError.js";
import { ConflictError } from "../../errors/ConflictError.js";

import { NotFoundError } from "../../errors/NotFoundError.js";
import { ConflictError } from "../../errors/ConflictError.js";
import { BadRequestError } from "../../errors/BadRequestError.js";



/* -------------------------------------------------------------------------- */
/*                                   PROFILE                                  */
/* -------------------------------------------------------------------------- */

export async function getProfessorProfile(professorId) {

    const professor = await findProfessorById(professorId);

    if (!professor) {
        throw new NotFoundError("Professor not found.");
    }

    return professor;

}


export async function editProfessorProfile(
    professorId,
    data
) {

    const professor = await findProfessorById(professorId);

    if (!professor) {
        throw new NotFoundError("Professor not found.");
    }

    return updateProfessorProfile(professorId, data);

}



/* -------------------------------------------------------------------------- */
/*                                  DASHBOARD                                 */
/* -------------------------------------------------------------------------- */

export async function getDashboard(professorId) {

    const professor = await findProfessorById(professorId);

    if (!professor) {
        throw new NotFoundError("Professor not found.");
    }

    return getProfessorDashboard(professorId);

}



/* -------------------------------------------------------------------------- */
/*                                   CLASSES                                  */
/* -------------------------------------------------------------------------- */

export async function getClasses(professorId) {

    const professor = await findProfessorById(professorId);

    if (!professor) {
        throw new NotFoundError("Professor not found.");
    }

    return findProfessorClasses(professorId);

}


export async function getClass(
    professorId,
    classId
) {

    const classroom = await findProfessorClassById(
        professorId,
        classId
    );

    if (!classroom) {
        throw new NotFoundError("Class not found.");
    }

    return classroom;

}


export async function createProfessorClass(
    professorId,
    data
) {

    const course = await findCourseById(data.courseId);

    if (!course) {
        throw new NotFoundError("Course not found.");
    }

    const existingClass = await findProfessorClass(

        professorId,

        data.courseId,

        data.academicYear,

        data.term,

        data.section

    );

    if (existingClass) {
        throw new ConflictError(
            "Class already exists."
        );
    }

    return createClass(
        professorId,
        data
    );

}



/* -------------------------------------------------------------------------- */
/*                                   SESSION                                  */
/* -------------------------------------------------------------------------- */

export async function createAttendanceSession(
    professorId,
    data
) {

    const classroom = await findClassById(
        professorId,
        data.classId
    );

    if (!classroom) {
        throw new NotFoundError(
            "Class not found."
        );
    }

    const activeSession =
        await findActiveSessionByClass(
            data.classId
        );

    if (activeSession) {
        throw new ConflictError(
            "An active session already exists for this class."
        );
    }

    const endTime = new Date(data.endTime);

    if (endTime <= new Date()) {
        throw new BadRequestError(
            "End time must be in the future."
        );
    }

    return createSession(
        data.classId,
        endTime
    );

}



export async function getActiveSessions(
    professorId
) {

    return findActiveSessions(
        professorId
    );

}



export async function getSessionHistory(
    professorId
) {

    return findSessionHistory(
        professorId
    );

}



export async function getSession(
    professorId,
    sessionId
) {

    const session = await findSessionById(
        professorId,
        sessionId
    );

    if (!session) {
        throw new NotFoundError(
            "Session not found."
        );
    }

    return session;

}



export async function closeAttendanceSession(
    professorId,
    sessionId
) {

    const session = await findSessionById(
        professorId,
        sessionId
    );

    if (!session) {
        throw new NotFoundError(
            "Session not found."
        );
    }

    if (session.status === "CLOSED") {
        throw new BadRequestError(
            "Session is already closed."
        );
    }

    return closeSession(
        sessionId
    );

}

export async function markManualAttendanceService(professorId,{studentId,sessionId}){

    const session=await findSessionById(professorId,sessionId);
    if(!session) throw new NotFoundError("Session not found.");

    const enrollment=await findEnrollment(studentId,session.classId);
    if(!enrollment) throw new NotFoundError("Student is not enrolled in this class.");

    const attendance=await findAttendance(studentId,sessionId);
    if(attendance) throw new ConflictError("Attendance already marked.");

    return markManualAttendance(studentId,sessionId);
}

export async function getSessionAttendanceService(professorId,sessionId){

    const session=await findSessionById(professorId,sessionId);
    if(!session) throw new NotFoundError("Session not found.");

    return findAttendanceBySession(professorId,sessionId);
}

export async function getClassAttendanceService(professorId,classId){

    return findAttendanceByClass(professorId,classId);

}

export async function getStudentAttendanceService(professorId,studentId){

    return findStudentAttendance(professorId,studentId);

}

export async function getAttendanceRegisterService(professorId,classId){

    return findAttendanceRegister(professorId,classId);

}

export async function getDashboardAnalyticsService(professorId){

    return getDashboardAnalytics(professorId);

}

export async function getClassAnalyticsService(professorId,classId){

    const analytics=await getClassAnalytics(professorId,classId);

    if(!analytics)
        throw new NotFoundError("Class not found.");

    const totalStudents=analytics._count.enrollments;
    const totalSessions=analytics._count.sessions;

    let totalAttendance=0;

    for(const session of analytics.sessions)
        totalAttendance+=session.attendances.length;

    const averageAttendance=
        totalSessions&&totalStudents
        ?Number(((totalAttendance/(totalStudents*totalSessions))*100).toFixed(2))
        :0;

    return{
        ...analytics,
        averageAttendance
    };

}

export async function getStudentAnalyticsService(professorId,studentId){

    const student=await getStudentAnalytics(professorId,studentId);

    if(!student)
        throw new NotFoundError("Student not found.");

    const totalPresent=student.attendances.length;

    return{
        ...student,
        totalPresent
    };

}

export async function getLowAttendanceStudentsService(professorId,threshold=75){

    const students=await findLowAttendanceStudents(professorId);

    return students.filter(student=>{

        const total=student.attendances.length;
        if(total===0) return true;

        const percentage=100;

        return percentage<threshold;

    });

}

export async function getAttendanceDistributionService(professorId,classId){

    const classroom=await getAttendanceDistribution(professorId,classId);

    if(!classroom)
        throw new NotFoundError("Class not found.");

    const totalSessions=classroom.sessions.length;

    const distribution={
        above90:0,
        between75And90:0,
        between50And75:0,
        below50:0
    };

    for(const enrollment of classroom.enrollments){

        const present=enrollment.student.attendances.length;

        const percentage=
            totalSessions
            ?(present/totalSessions)*100
            :0;

        if(percentage>=90)
            distribution.above90++;
        else if(percentage>=75)
            distribution.between75And90++;
        else if(percentage>=50)
            distribution.between50And75++;
        else
            distribution.below50++;
    }

    return distribution;

}
