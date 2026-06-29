import { createContext, useEffect, useState } from "react";
import {
    loginService,
    logoutService,
    getCurrentUserService
} from "../services/auth.service";

const AuthContext = createContext();

function AuthProvider({ children }) {

    console.log("✅ AuthProvider Rendered");

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        console.log("🚀 useEffect Started");

        async function initialize() {

            console.log("📞 Calling GET /auth/me");

            try {

                const user = await getCurrentUserService();

                console.log("✅ User received:", user);

                setUser(user);

            } catch (err) {

                console.error("❌ initialize failed:", err);

                setUser(null);

            } finally {

                console.log("🏁 Initialization Finished");

                setLoading(false);

            }

        }

        initialize();

    }, []);

    async function login(credentials) {

        console.log("📞 Calling POST /auth/login");

        const user = await loginService(credentials);

        console.log("✅ Login Success:", user);

        setUser(user);

    }

    async function logout() {

        console.log("📞 Calling POST /auth/logout");

        await logoutService();

        console.log("✅ Logged Out");

        setUser(null);

    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export { AuthContext, AuthProvider };