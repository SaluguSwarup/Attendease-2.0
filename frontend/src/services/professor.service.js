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