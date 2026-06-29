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

export async function getSessions(classId){

    const response=await api.get(
        `/professor/classes/${classId}/sessions`
    );

    return response.data;

}

export async function getAttendance(classId,sessionId){

    console.log("getAttendance called", classId, sessionId);
    const response=await api.get(
        `/professor/classes/${classId}/sessions/${sessionId}`
    );
    return response.data;

}
