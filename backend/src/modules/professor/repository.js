// professor.repository.js

import prisma from "../../config/prisma.js";



/* -------------------------------------------------------------------------- */
/*                                   CLASS                                    */
/* -------------------------------------------------------------------------- */

export async function findCourseById(courseId) {
    return prisma.course.findUnique({
        where: {
            id: courseId
        }
    });
}


export async function findProfessorClass(
    professorId,
    courseId,
    academicYear,
    term,
    section
) {
    return prisma.class.findFirst({
        where: {
            professorId,
            courseId,
            academicYear,
            term,
            section
        }
    });
}


export async function createClass(professorId, data) {

    return prisma.class.create({

        data: {
            professorId,
            courseId: data.courseId,
            academicYear: data.academicYear,
            term: data.term,
            section: data.section
        },

        include: {
            course: true,
            professor: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }

    });

}


export async function findClassById(
    professorId,
    classId
) {

    return prisma.class.findFirst({

        where: {
            id: classId,
            professorId
        },

        include: {

            course: true,

            professor: {
                select: {
                    id: true,
                    name: true
                }
            },

            _count: {
                select: {
                    enrollments: true,
                    sessions: true
                }
            }

        }

    });

}



/* -------------------------------------------------------------------------- */
/*                                  SESSION                                   */
/* -------------------------------------------------------------------------- */

export async function findActiveSessionByClass(classId) {

    return prisma.session.findFirst({

        where: {
            classId,
            status: "ACTIVE"
        }

    });

}


export async function createSession(
    classId,
    endTime
) {

    return prisma.session.create({

        data: {

            classId,

            startTime: new Date(),

            endTime,

            status: "ACTIVE"

        },

        include: {

            class: {

                include: {

                    course: true,

                    professor: {
                        select: {
                            id: true,
                            name: true
                        }
                    }

                }

            }

        }

    });

}


export async function findActiveSessions(
    professorId
) {

    return prisma.session.findMany({

        where: {

            status: "ACTIVE",

            class: {
                professorId
            }

        },

        include: {

            class: {

                include: {

                    course: true

                }

            }

        },

        orderBy: {
            startTime: "desc"
        }

    });

}


export async function findSessionHistory(
    professorId
) {

    return prisma.session.findMany({

        where: {

            class: {
                professorId
            }

        },

        include: {

            class: {

                include: {

                    course: true

                }

            }

        },

        orderBy: {
            createdAt: "desc"
        }

    });

}


export async function findSessionById(
    professorId,
    sessionId
) {

    return prisma.session.findFirst({

        where: {

            id: sessionId,

            class: {
                professorId
            }

        },

        include: {

            class: {

                include: {

                    course: true,

                    professor: {
                        select: {
                            id: true,
                            name: true
                        }
                    }

                }

            }

        }

    });

}


export async function closeSession(
    sessionId
) {

    return prisma.session.update({

        where: {
            id: sessionId
        },

        data: {

            status: "CLOSED",

            closedAt: new Date()

        }

    });

}


/* -------------------------------------------------------------------------- */
/*                                ATTENDANCE                                  */
/* -------------------------------------------------------------------------- */

export async function findEnrollment(studentId, classId) {
    return prisma.enrollment.findFirst({
        where: {
            studentId,
            classId
        }
    });
}

export async function findAttendance(studentId, sessionId) {
    return prisma.attendance.findFirst({
        where: {
            studentId,
            sessionId
        }
    });
}

export async function markManualAttendance(studentId, sessionId) {

    return prisma.attendance.create({

        data: {
            studentId,
            sessionId,
            status: "PRESENT",
            markedAt: new Date()
        }

    });

}



export async function findAttendanceBySession(
    professorId,
    sessionId
) {

    return prisma.attendance.findMany({

        where: {

            sessionId,

            session: {

                class: {
                    professorId
                }

            }

        },

        include: {

            student: true,

            session: {

                include: {

                    class: {
                        include: {
                            course: true
                        }
                    }

                }

            }

        }

    });

}



export async function findAttendanceByClass(
    professorId,
    classId
) {

    return prisma.attendance.findMany({

        where: {

            session: {

                classId,

                class: {
                    professorId
                }

            }

        },

        include: {

            student: true,

            session: true

        },

        orderBy: {

            session: {
                startTime: "desc"
            }

        }

    });

}



export async function findStudentAttendance(
    professorId,
    studentId
) {

    return prisma.attendance.findMany({

        where: {

            studentId,

            session: {

                class: {

                    professorId

                }

            }

        },

        include: {

            session: {

                include: {

                    class: {

                        include: {

                            course: true

                        }

                    }

                }

            }

        }

    });

}



export async function findAttendanceRegister(
    professorId,
    classId
) {

    return prisma.enrollment.findMany({

        where: {

            classId,

            class: {
                professorId
            }

        },

        include: {

            student: true,

            class: {

                include: {

                    sessions: {

                        include: {

                            attendances: true

                        }

                    }

                }

            }

        }

    });

}


/* -------------------------------------------------------------------------- */
/*                                 ANALYTICS                                  */
/* -------------------------------------------------------------------------- */

export async function getDashboardAnalytics(
    professorId
) {

    const totalClasses = await prisma.class.count({

        where: {
            professorId
        }

    });

    const totalStudents = await prisma.enrollment.count({

        where: {

            class: {
                professorId
            }

        }

    });

    const totalSessions = await prisma.session.count({

        where: {

            class: {
                professorId
            }

        }

    });

    const totalAttendance = await prisma.attendance.count({

        where: {

            session: {

                class: {
                    professorId
                }

            }

        }

    });

    const activeSessions = await prisma.session.count({

        where: {

            status: "ACTIVE",

            class: {
                professorId
            }

        }

    });

    return {

        totalClasses,

        totalStudents,

        totalSessions,

        totalAttendance,

        activeSessions

    };

}



export async function getClassAnalytics(
    professorId,
    classId
) {

    return prisma.class.findFirst({

        where: {

            id: classId,

            professorId

        },

        include: {

            course: true,

            _count: {

                select: {

                    enrollments: true,

                    sessions: true

                }

            },

            sessions: {

                include: {

                    attendances: true

                }

            }

        }

    });

}



export async function getStudentAnalytics(professorId,studentId){

    return prisma.student.findUnique({

        where:{id:studentId},

        include:{

            enrollments:{
                where:{
                    class:{
                        professorId
                    }
                },
                include:{
                    class:{
                        include:{
                            course:true,
                            sessions:{
                                include:{
                                    attendances:{
                                        where:{studentId}
                                    }
                                }
                            }
                        }
                    }
                }
            }

        }

    });

}


export async function findLowAttendanceStudents(professorId,classId){

    return prisma.class.findFirst({

        where:{
            id:classId,
            professorId
        },

        include:{

            sessions:{
                include:{
                    attendances:true
                }
            },

            enrollments:{
                include:{
                    student:true
                }
            }

        }

    });

}


export async function getAttendanceDistribution(
    professorId,
    classId
) {

    return prisma.class.findFirst({

        where: {

            id: classId,

            professorId

        },

        include: {

            enrollments: {

                include: {

                    student: {

                        include: {

                            attendances: {

                                where: {

                                    session: {

                                        classId

                                    }

                                }

                            }

                        }

                    }

                }

            },

            sessions: true

        }

    });

}
