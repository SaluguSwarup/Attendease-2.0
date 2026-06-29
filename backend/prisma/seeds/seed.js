import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

import {
    professors,
    courses,
    years,
    terms,
    sections,
    topics,
    students
} from "./index.js";

const prisma = new PrismaClient();

async function clearDatabase() {

    await prisma.class.deleteMany();

    await prisma.course.deleteMany();

    await prisma.professor.deleteMany();

}

async function seedProfessors() {

    const hashedPassword = await bcrypt.hash("password", 10);

    await prisma.professor.createMany({

        data: professors.map(professor => ({

            ...professor,

            passwordHash: hashedPassword

        }))

    });

}

async function seedCourses() {

    await prisma.course.createMany({

        data: courses

    });

}

async function seedClasses() {

    const professorRecords = await prisma.professor.findMany();

    const courseRecords = await prisma.course.findMany();

    const professorMap = {};

    for (const professor of professorRecords) {

        if (!professorMap[professor.department]) {

            professorMap[professor.department] = [];

        }

        professorMap[professor.department].push(professor);

    }

    const professorIndex = {};

    Object.keys(professorMap).forEach(department => {

        professorIndex[department] = 0;

    });

    const classes = [];

    for (const year of years) {

        for (const term of terms) {

            let sectionIndex = 0;

            for (const course of courseRecords) {

                const department = course.department;

                const list = professorMap[department];

                if (!list || list.length === 0) continue;

                const professor = list[professorIndex[department]];

                classes.push({

                    courseId: course.id,

                    professorId: professor.id,

                    academicYear: year,

                    term,

                    section: sections[sectionIndex % sections.length]

                });

                professorIndex[department] =
                    (professorIndex[department] + 1) % list.length;

                sectionIndex++;

            }

        }

    }

    await prisma.class.createMany({

        data: classes

    });

}


async function seedSessions() {

    const classes = await prisma.class.findMany();

    const sessions = [];

    for (const cls of classes) {

        const baseDate = new Date(cls.academicYear, 0, 1);

        topics.forEach((topic, index) => {

            const lectureDate = new Date(baseDate);

            lectureDate.setDate(
                lectureDate.getDate() + (index * 3)
            );

            sessions.push({

                classId: cls.id,

                lectureNumber: index + 1,

                lectureDate,

                topic

            });

        });

    }

    await prisma.session.createMany({

        data: sessions

    });

}

async function seedStudents() {

    console.log("🎓 Seeding students...");

    const hashedPassword = await bcrypt.hash("password", 10);

    await prisma.student.createMany({

        data: students.map(student => ({

            ...student,

            passwordHash: hashedPassword

        }))

    });

}


async function seedEnrollments() {

    console.log("📝 Seeding enrollments...");

    const students = await prisma.student.findMany();

    const classes = await prisma.class.findMany({
        include: {
            course: true
        }
    });

    console.log("Students:", students.length);
    console.log("Classes:", classes.length);

    const enrollments = [];

    for (const cls of classes) {

        const eligibleStudents = students.filter(student =>
            student.department === cls.course.department
        );

        console.log(
            cls.id,
            cls.course.department,
            eligibleStudents.length
        );

        for (const student of eligibleStudents) {

            enrollments.push({
                studentId: student.id,
                classId: cls.id
            });

        }

    }

    console.log("Enrollments:", enrollments.length);

    await prisma.enrollment.createMany({
        data: enrollments,
        skipDuplicates: true
    });

}


async function seedAttendance() {

    console.log("✅ Seeding attendance...");

    const sessions = await prisma.session.findMany();

    const attendances = [];

    for (const session of sessions) {

        const enrollments = await prisma.enrollment.findMany({

            where: {
                classId: session.classId
            }

        });

        for (const enrollment of enrollments) {

            // 90% Present
            if (Math.random() < 0.90) {

                attendances.push({

                    studentId: enrollment.studentId,

                    sessionId: session.id,

                    method: "AUTO"

                });

            }

        }

    }

    console.log("Attendance Records:", attendances.length);

    await prisma.attendance.createMany({

        data: attendances,

        skipDuplicates: true

    });

}


async function main() {

    console.log("🗑 Clearing database...");

    await clearDatabase();

    console.log("👨‍🏫 Seeding professors...");

    await seedProfessors();

    console.log("📚 Seeding courses...");

    await seedCourses();

    console.log("🏫 Seeding classes...");

    await seedClasses();


    console.log("✅ Database seeded successfully.");

    await seedSessions();
    await seedStudents();
    await seedEnrollments();
    await seedAttendance();
}


main()
    .catch(error => {

        console.error("❌ Seed failed:");

        console.error(error);

        process.exit(1);

    })
    .finally(async () => {

        await prisma.$disconnect();

    });