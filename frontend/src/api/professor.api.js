import api from "./axios";
export async function getProfessorDashboard(){
    const response=await api.get("/professor/dashboard");
    return response.data;
}