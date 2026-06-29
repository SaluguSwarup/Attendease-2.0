import { getProfessorDashboard } from "../api/professor.api";
export async function getProfessorDashboardService(){
    const response=await getProfessorDashboard();
    return response.data;

}