import { prisma } from "../../config/prisma.js";

export async function getProfessorDashboardRepository(professorId){

    return await prisma.professor.findUnique({
        where:{
            id:professorId
        },
        select:{
            id:true,
            name:true,
            email:true,
            department:true,
            createdAt:true,
            updatedAt:true
        }
    });

}

export async function getClasses(professorId,academicYear){

    return await prisma.class.findMany({

        where:{
            professorId,
            ...(academicYear && {academicYear:Number(academicYear)})
        },

        select:{

            id:true,

            academicYear:true,

            term:true,

            section:true,

            createdAt:true,

            updatedAt:true,

            course:{
                select:{
                    courseCode:true,
                    courseName:true,
                    credits:true,
                    department:true
                }
            },

            professor:{
                select:{
                    name:true
                }
            }

        },

        orderBy:[
            {academicYear:"desc"},
            {term:"asc"},
            {course:{courseCode:"asc"}}
        ]

    });

}


export async function getClass(classId,professorId){

    return await prisma.class.findFirst({

        where:{
            id:Number(classId),
            professorId
        },

        select:{

            id:true,

            academicYear:true,

            term:true,

            section:true,

            createdAt:true,

            updatedAt:true,

            course:{
                select:{
                    id:true,
                    courseCode:true,
                    courseName:true,
                    credits:true,
                    department:true
                }
            },

            professor:{
                select:{
                    id:true,
                    name:true
                }
            }

        }

    });

}


export async function getSessions(classId,professorId){

    return await prisma.session.findMany({

        where:{

            classId:Number(classId),

            class:{
                professorId
            }

        },

        select:{

            id:true,
        
            lectureNumber:true,
        
            lectureDate:true,
        
            topic:true,
        
            class:{
                select:{
                    id:true,
                    section:true,
                    course:{
                        select:{
                            courseCode:true,
                            courseName:true
                        }
                    }
                }
            }
        
        },

        orderBy:{
            lectureNumber:"desc"
        }

    });

}


export async function getAttendance(sessionId,professorId){

    return await prisma.session.findFirst({

        where:{

            id:Number(sessionId),

            class:{
                professorId
            }

        },

        select:{

            id:true,

            lectureNumber:true,

            lectureDate:true,

            topic:true,

            class:{
                select:{

                    id:true,

                    section:true,

                    course:{
                        select:{
                            courseCode:true,
                            courseName:true
                        }
                    }

                }
            },

            attendances:{

                select:{

                    markedAt:true,

                    method:true,

                    student:{
                        select:{

                            id:true,

                            rollNumber:true,

                            name:true,

                            department:true,

                            year:true

                        }
                    }

                },

                orderBy:{
                    student:{
                        rollNumber:"asc"
                    }
                }

            }

        }

    });

}
