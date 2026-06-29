import { getProfessorDashboardRepository } from "./repository.js";
export async function getProfessorDashboardService(professorId){
    const professor=await getProfessorDashboardRepository(professorId);
    return professor;
}

import { getClasses } from "./repository.js";

export async function classes(professorId,academicYear){

    return await getClasses(professorId,academicYear);

}
