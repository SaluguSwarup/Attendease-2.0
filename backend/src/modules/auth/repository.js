import prisma from "../../lib/prisma.js";

export async function findUserByEmail(email) {

    const professor = await prisma.professor.findUnique({
        where: {
            email,
        },
    });

    if (professor) {
        return {
            ...professor,
            role: "PROFESSOR",
        };
    }

    const student = await prisma.student.findUnique({
        where: {
            email,
        },
    });

    if (student) {
        return {
            ...student,
            role: "STUDENT",
        };
    }

    return null;
}