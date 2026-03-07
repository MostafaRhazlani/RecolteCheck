import React, { createContext, useContext, useCallback, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/src/data/firebase/firebaseConfig";
import { authRepository } from "@/src/data/firebase/repositories/AuthRepository";
import { User } from "@/src/domain/models/User";

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isSubmitting: boolean;
    error: string | null;
    register: (fn: string, ln: string, e: string, p: string) => Promise<void>;
    login: (e: string, p: string) => Promise<void>;
    logout: () => Promise<void>;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                const userProfile = await authRepository.getUserProfile(firebaseUser.uid);
                setUser(userProfile);
            } else {
                setUser(null);
            }
            setIsLoading(false);
        });
        return unsubscribe;
    }, []);

    const login = useCallback(async (email: string, pass: string) => {
        setIsSubmitting(true);
        setError(null);
        try {
            const loggedInUser = await authRepository.login(email, pass);
            setUser(loggedInUser);
        } catch (err: any) {
            setError(err.message || "Login failed");
            throw err;
        } finally {
            setIsSubmitting(false);
        }
    }, []);

    const register = useCallback(async (fn: string, ln: string, e: string, p: string) => {
        setIsSubmitting(true);
        setError(null);
        try {
            const registeredUser = await authRepository.register(fn, ln, e, p);
            setUser(registeredUser);
        } catch (err: any) {
            setError(err.message || "Registration failed");
            throw err;
        } finally {
            setIsSubmitting(false);
        }
    }, []);

    const logout = useCallback(async () => {
        setIsSubmitting(true);
        setError(null);
        try {
            await authRepository.logout();
            setUser(null);
        } catch (err: any) {
            setError(err.message || "Logout failed");
            throw err;
        } finally {
            setIsSubmitting(false);
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, isLoading, isSubmitting, error, login, register, logout, clearError: () => setError(null) }}>
            {children}
        </AuthContext.Provider>
    );
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
};