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
