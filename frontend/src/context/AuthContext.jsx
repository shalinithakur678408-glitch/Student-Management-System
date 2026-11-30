import { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    setUser(null);
                    return;
                }
                const res = await axiosInstance.get("/auth/me");
                setUser(res.data.data);

            } catch {
                localStorage.removeItem("token");
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkUser();
    }, []);

    useEffect(() => {
        const handleUnauthorized = () => {
            setUser(null);
            setLoading(false);
        };
        window.addEventListener("lms:unauthorized", handleUnauthorized);
        return () => window.removeEventListener("lms:unauthorized", handleUnauthorized);
    }, []);

    const refreshUser = async () => {
        const userRes = await axiosInstance.get("/auth/me");
        setUser(userRes.data.data);
        return userRes.data.data;
    };

    const login = async (credentials) => {
        const res = await axiosInstance.post("/auth/login",credentials);
        const token =res.data?.data?.token || res.data?.token;
        if (!token) {
            throw new Error("Login response mein token nahi mila");
        }
        localStorage.setItem("token", token);
        return refreshUser();
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{user,loading,login,logout,refreshUser}}>
            {children}
        </AuthContext.Provider>
    );
}