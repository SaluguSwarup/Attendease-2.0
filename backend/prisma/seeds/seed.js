import bcrypt from "bcrypt";
import { PrismaClient, AcademicTerm } from "@prisma/client";
const prisma = new PrismaClient();

async function seedProfessor() {
    const passwordHash = await bcrypt.hash("professor123", 10);

    return prisma.professor.upsert({
        where: {
            email: "rajesh.sharma@attendease.edu",
        },
        update: {},
        create: {
            name: "Dr. Rajesh Sharma",
            email: "rajesh.sharma@attendease.edu",
            passwordHash,
            department: "Computer Science",
        },
    });
}

async function seedStudents() {
    const passwordHash = await bcrypt.hash("student123", 10);

    const rahul = await prisma.student.upsert({
        where: {
            email: "rahul.verma@attendease.edu",
        },
        update: {},
        create: {
            rollNumber: "CS23001",
            name: "Rahul Verma",
            email: "rahul.verma@attendease.edu",
            passwordHash,
            department: "Computer Science",
            year: 2,
        },
    });

    const priya = await prisma.student.upsert({
        where: {
            email: "priya.singh@attendease.edu",
        },
        update: {},
        create: {
            rollNumber: "CS23002",
            name: "Priya Singh",
            email: "priya.singh@attendease.edu",
            passwordHash,
            department: "Computer Science",
            year: 2,
        },
    });

    return { rahul, priya };
}

async function seedCourse() {
    return prisma.course.upsert({
        where: {
            courseCode: "CS201",
        },
        update: {},
        create: {
            courseCode: "CS201",
            courseName: "Data Structures",
            credits: 4,
            department: "Computer Science",
        },
    });
}

async function seedClass(course, professor) {
    return prisma.class.upsert({
        where: {
            courseId_academicYear_term_section: {
                courseId: course.id,
                academicYear: 2026,
                term: AcademicTerm.MONSOON,
                section: "A",
            },
        },
        update: {},
        create: {
            courseId: course.id,
            professorId: professor.id,
            academicYear: 2026,
            term: AcademicTerm.MONSOON,
            section: "A",
        },
    });
}

async function seedEnrollments(classObj, students) {
    await prisma.enrollment.upsert({
        where: {
            studentId_classId: {
                studentId: students.rahul.id,
                classId: classObj.id,
            },
        },
        update: {},
        create: {
            studentId: students.rahul.id,
            classId: classObj.id,
        },
    });

    await prisma.enrollment.upsert({
        where: {
            studentId_classId: {
                studentId: students.priya.id,
                classId: classObj.id,
            },
        },
        update: {},
        create: {
            studentId: students.priya.id,
            classId: classObj.id,
        },
    });
}

async function main() {
    const professor = await seedProfessor();

    const students = await seedStudents();

    const course = await seedCourse();

    const classObj = await seedClass(course, professor);

    await seedEnrollments(classObj, students);

    console.log("Database seeded successfully.");
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });