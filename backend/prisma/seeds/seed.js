import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

import {
    professors,
    courses,
    years,
    terms,
    sections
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