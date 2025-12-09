// src/pages/DashboardPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';

// We will create these dashboard components next
import DoctorDashboard from '../components/dashboards/DoctorDashboard';
import AdminDashboard from '../components/dashboards/AdminDashboard';
import LabDashboard from '../components/dashboards/LabDashboard';
import PatientDashboard from '../components/dashboards/PatientDashboard';
import HospitalDashboard from '../components/dashboards/HospitalDashboard';
// import LabDashboard from '../components/dashboards/LabDashboard'; // For the future

const DashboardPage = () => {
    const { user } = useAuth();

    if (!user) {
        return <div className="text-center p-10">Loading user data...</div>;
    }

    // Render the correct dashboard based on the user's role
    switch (user.role) {
        case 'doctor':
            return <DoctorDashboard />;
        case 'super_admin':
            return <AdminDashboard />;
        case 'lab_admin': // <-- ADD THIS CASE
            return <LabDashboard />;
        case 'hospital_admin': // <-- ADD THIS CASE
            return <HospitalDashboard />;
        case 'patient': // <-- ADD THIS CASE
            return <PatientDashboard />;
        // case 'lab_admin':
        //     return <LabDashboard />;
        default:
            return (
                <div className="container mx-auto p-8">
                    <h1 className="text-2xl">Welcome, {user.email}</h1>
                    <p>Your dashboard is coming soon.</p>
                </div>
            );
    }
};

export default DashboardPage;