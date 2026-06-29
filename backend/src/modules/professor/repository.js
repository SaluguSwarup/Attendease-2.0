import prisma from "../../config/prisma.js";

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