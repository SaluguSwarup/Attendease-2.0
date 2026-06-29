import { getProfessorDashboardRepository } from "./repository.js";
export async function getProfessorDashboardService(professorId){
    const professor=await getProfessorDashboardRepository(professorId);
    return professor;
}