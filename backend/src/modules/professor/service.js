import { getProfessorDashboardRepository } from "./repository.js";
export async function getProfessorDashboardService(professorId){
    const professor=await getProfessorDashboardRepository(professorId);
    return professor;
}

import { getClasses } from "./repository.js";

export async function classes(professorId,academicYear){

    return await getClasses(professorId,academicYear);

}

import { getClass } from "./repository.js";

export async function classDetails(classId,professorId){

    return await getClass(classId,professorId);

}

import { getSessions } from "./repository.js";

export async function sessions(classId,professorId){

    return await getSessions(classId,professorId);

}

import { getAttendance } from "./repository.js";

export async function attendance(sessionId,professorId){

    return await getAttendance(sessionId,professorId);

}
