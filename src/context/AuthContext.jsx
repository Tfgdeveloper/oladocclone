// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import {jwtDecode} from 'jwt-decode'; // We need to install this library

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for a token in local storage when the app first loads
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const decodedUser = jwtDecode(token);
                // Optional: Check if token is expired
                const isExpired = decodedUser.exp * 1000 < Date.now();
                if (!isExpired) {
                    setUser(decodedUser.user);
                } else {
                    localStorage.removeItem('token'); // Clean up expired token
                }
            }
        } catch (error) {
            console.error("Failed to decode token", error);
        } finally {
            setLoading(false);
        }
    }, []);

    const login = (token) => {
        localStorage.setItem('token', token);
        const decodedUser = jwtDecode(token);
        setUser(decodedUser.user);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    // The value provided to consuming components
    const value = { user, login, logout, isAuthenticated: !!user, isLoading: loading };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to use the auth context
export const useAuth = () => {
    return useContext(AuthContext);
};