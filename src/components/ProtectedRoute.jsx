// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
    const { isAuthenticated, isLoading } = useAuth();

    // While the context is checking for a token, show a loading message
    if (isLoading) {
        return <div className="text-center p-10">Loading...</div>;
    }

    // If the user is authenticated, render the child route (the actual dashboard)
    if (isAuthenticated) {
        return <Outlet />;
    }

    // If not authenticated, redirect to the login page
    return <Navigate to="/login" replace />;
};

export default ProtectedRoute;