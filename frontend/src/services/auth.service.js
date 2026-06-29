import{
    login,
    logout,
    getCurrentUser
}from "../api/auth.api";

export async function loginService(credentials){

    const response=await login(credentials);

    return response.data;

}

export async function logoutService(){

    await logout();

}

export async function getCurrentUserService(){

    const response=await getCurrentUser();

    return response.data;

}