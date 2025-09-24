"use client";

import { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { apiClient } from './apiClient';

interface AuthContextType {
    token: string | null;
    isLoading: boolean;
    login: (employeeId: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem('userToken');
        if (storedToken) {
            setToken(storedToken);
        }
        setIsLoading(false);
    }, []);

    const login = async (employeeId: string, password: string) => {
        const response = await apiClient.post<{ token: string }>('/auth/login', {
            employee_id: employeeId,
            password: password,
        });
        localStorage.setItem('userToken', response.token);
        setToken(response.token);
    };

    const logout = () => {
        localStorage.removeItem('userToken');
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ token, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
