import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    async function handleLogin() {
        console.log("Button clicked");
    
        try {
            console.log("Calling login...");
    
            await login({ email, password });
    
            console.log("Login finished");
    
            navigate("/professor/dashboard");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Login Failed");
        }
    }


    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
    
            <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-2xl">
    
                <h1 className="text-center text-4xl font-bold text-slate-900">
                    AttendEase
                </h1>
    
                <p className="mt-2 mb-8 text-center text-slate-500">
                    Professor Portal
                </p>
    
                <div className="space-y-5">
    
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                    />
    
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                    />
    
                    <button
                        onClick={handleLogin}
                        className="w-full rounded-lg bg-slate-900 py-3 font-semibold text-white transition hover:bg-slate-800"
                    >
                        Sign In
                    </button>
    
                </div>
    
            </div>
    
        </div>
    );
}

export default Login;