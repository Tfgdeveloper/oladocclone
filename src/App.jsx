// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import Layouts
import PublicLayout from './components/layouts/PublicLayout';
import DashboardLayout from './components/layouts/DashboardLayout';

// Import Components
import ProtectedRoute from './components/ProtectedRoute';

// Import Pages
import HomePage from './pages/HomePage';
import DoctorListPage from './pages/DoctorListPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import HospitalListPage from './pages/HospitalListPage';
import HospitalProfilePage from './pages/HospitalProfilePage';
import SearchResultsPage from './pages/SearchResultsPage';
import AddReviewPage from './pages/AddReviewPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SpecialtiesListPage from './pages/SpecialtiesListPage';
import CityPage from './pages/CityPage';

// Placeholder component
const PlaceholderPage = ({ title }) => (
    <div className="container mx-auto p-8"><h1 className="text-4xl font-bold">{title}</h1></div>
);

function App() {
    return (
        <Routes>
            {/* --- PUBLIC ROUTES --- */}
            {/* All routes inside here will share the PublicLayout (with Header and Footer) */}
            <Route path="/" element={<PublicLayout />}>
                <Route index element={<HomePage />} />
                <Route path="hospitals" element={<HospitalListPage />} />
                <Route path="hospital/:hospitalId" element={<HospitalProfilePage />} />
                <Route path="pakistan/:citySlug/:specialtySlug" element={<DoctorListPage />} />
                <Route path="doctor/:doctorId" element={<DoctorProfilePage />} />
                <Route path="search" element={<SearchResultsPage />} />
                <Route path="add-review" element={<AddReviewPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="pakistan" element={<SpecialtiesListPage />} />
                <Route path="pakistan/:citySlug" element={<CityPage />} />
                
                {/* Placeholder routes for footer/header links */}
                <Route path="blog" element={<PlaceholderPage title="Health Blog" />} />
                <Route path="labs" element={<PlaceholderPage title="Labs" />} />
                <Route path="surgeries" element={<PlaceholderPage title="Surgeries" />} />
                <Route path="register-doctor" element={<RegisterPage />} />
            </Route>

            {/* --- PROTECTED DASHBOARD ROUTES --- */}
            {/* All routes inside here will be protected and use the DashboardLayout (Header, NO Footer) */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<DashboardPage />} />
                    {/* You can add more specific dashboard routes here later, e.g., */}
                    {/* <Route path="profile" element={<ProfileSettingsPage />} /> */}
                </Route>
            </Route>
            
        </Routes>
    );
}

export default App;