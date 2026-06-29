import { getProfessorDashboard } from "../api/professor.api";
export async function getProfessorDashboardService(){
    const response=await getProfessorDashboard();
    return response.data;

}
import { getClasses } from "../api/professor.api";
export async function getClassesService(year){

    const response=await getClasses(year);

    return response.data;

}

import { getClass } from "../api/professor.api";

export async function getClassService(id){

    const response=await getClass(id);

    return response.data;

}

import { getSessions } from "../api/professor.api";

export async function getSessionsService(classId){

    const response=await getSessions(classId);

    return response.data;

}

import { getAttendance } from "../api/professor.api";

export async function getAttendanceService(classId,sessionId){

    const response=await getAttendance(
        classId,
        sessionId
    );

    return response.data;

}

