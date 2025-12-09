// src/components/layouts/DashboardLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';


const DashboardLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            
            <main className="flex-grow">
                <Outlet /> {/* The specific dashboard page will be rendered here */}
            </main>
        </div>
    );
};

export default DashboardLayout;