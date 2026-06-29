import api from "./axios";
export async function getProfessorDashboard(){
    const response=await api.get("/professor/dashboard");
    return response.data;
}

export async function getClasses(year){
    const response=await api.get("/professor/classes",{
        params:{
            year
        }

    });
    return response.data;
}

export async function getClass(id){

    const response=await api.get(
        `/professor/classes/${id}`
    );

    return response.data;

}
