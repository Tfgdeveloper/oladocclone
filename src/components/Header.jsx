// src/components/Header.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DoctorsDropdown from './DoctorsDropdown';
import HospitalsDropdown from './HospitalsDropdown';
import LabsDropdown from './LabsDropdown';

const Header = () => {
    const isAuthenticated = false;

    // Desktop dropdown state
    const [openMenu, setOpenMenu] = useState(null); // 'doctors' | 'hospitals' | 'labs' | null

    // Mobile slide-in
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileOpenSection, setMobileOpenSection] = useState(null); // 'doctors' | 'hospitals' | 'labs' | null

    const doctorsRef = useRef(null);
    const hospitalsRef = useRef(null);
    const labsRef = useRef(null);

    const handleToggle = (menuKey) => {
        setOpenMenu((prev) => (prev === menuKey ? null : menuKey));
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen((prev) => !prev);
        setOpenMenu(null);            // close desktop dropdowns
        setMobileOpenSection(null);   // reset mobile accordions
    };

    // Desktop: close dropdowns on outside click
    useEffect(() => {
        const handler = (e) => {
            const refs = [doctorsRef, hospitalsRef, labsRef];
            const clickedInside = refs.some(
                (ref) => ref.current && ref.current.contains(e.target)
            );
            if (!clickedInside) setOpenMenu(null);
        };

        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const toggleMobileSection = (sectionKey) => {
        setMobileOpenSection((prev) => (prev === sectionKey ? null : sectionKey));
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50 shadow-md">
            <nav className="container mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
                {/* LOGO */}
                <Link to="/" className="text-3xl md:text-4xl font-bold">
                    <img src="images/logo.png" className="w-30"/>
                </Link>

                {/* DESKTOP NAV */}
                <div className="hidden md:flex items-center space-x-8">
                    <div ref={doctorsRef} className="relative">
                        <DoctorsDropdown
                            isOpen={openMenu === 'doctors'}
                            onToggle={() => handleToggle('doctors')}
                        />
                    </div>

                    <div ref={hospitalsRef} className="relative">
                        <HospitalsDropdown
                            isOpen={openMenu === 'hospitals'}
                            onToggle={() => handleToggle('hospitals')}
                        />
                    </div>

                    <div ref={labsRef} className="relative">
                        <LabsDropdown
                            isOpen={openMenu === 'labs'}
                            onToggle={() => handleToggle('labs')}
                        />
                    </div>

                    <Link
                        to="/surgeries"
                        className="text-gray-600 hover:text-blue-600 font-medium"
                    >
                        Surgeries
                    </Link>
                    <Link
                        to="/blog"
                        className="text-gray-600 hover:text-blue-600 font-medium"
                    >
                        Health Blog
                    </Link>
                </div>

                {/* DESKTOP BUTTONS */}
                <div className="hidden md:flex items-center space-x-3">
                    <Link
                        to="/register-doctor"
                        className="bg-orange-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-orange-600 text-sm"
                    >
                        Join as Doctor
                    </Link>

                    {isAuthenticated ? (
                        <Link
                            to="/dashboard"
                            className="bg-indigo-900 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-800 text-sm"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <Link
                            to="/login"
                            className="bg-indigo-900 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-800 text-sm"
                        >
                            Login / SignUp
                        </Link>
                    )}
                </div>

                {/* MOBILE HAMBURGER */}
                <button
                    className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700"
                    onClick={toggleMobileMenu}
                >
                    {isMobileMenuOpen ? (
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    )}
                </button>
            </nav>

            {/* MOBILE SLIDE-IN MENU */}
            {isMobileMenuOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/30 z-40"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />

                    {/* Panel */}
                    <div className="fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50">
                        <div className="flex justify-between items-center px-4 py-3 border-b">
                            <span className="font-semibold text-gray-800 text-lg">
                                Menu
                            </span>
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="p-1 rounded-md text-gray-700 hover:bg-gray-100"
                            >
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div className="px-4 py-4 space-y-4 overflow-y-auto h-[calc(100%-56px)]">
                            {/* DOCTORS (mobile dropdown) */}
                            <div>
                                <button
                                    type="button"
                                    onClick={() => toggleMobileSection('doctors')}
                                    className="flex items-center justify-between w-full py-2 border-b text-gray-700 font-medium"
                                >
                                    <span>Doctors</span>
                                    <span className="text-gray-400 text-sm">
                                        {mobileOpenSection === 'doctors' ? '−' : '+'}
                                    </span>
                                </button>
                                {mobileOpenSection === 'doctors' && (
                                    <div className="mt-2 pl-2 space-y-2">
                                        <Link
                                            to="/doctors"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            All Doctors
                                        </Link>
                                        <Link
                                            to="/pakistan"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Find by Speciality
                                        </Link>
                                        <Link
                                            to="/treatments"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Find by Treatment
                                        </Link>
                                        <Link
                                            to="/conditions"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Find by Condition
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* HOSPITALS (mobile dropdown) */}
                            <div>
                                <button
                                    type="button"
                                    onClick={() => toggleMobileSection('hospitals')}
                                    className="flex items-center justify-between w-full py-2 border-b text-gray-700 font-medium"
                                >
                                    <span>Hospitals</span>
                                    <span className="text-gray-400 text-sm">
                                        {mobileOpenSection === 'hospitals' ? '−' : '+'}
                                    </span>
                                </button>
                                {mobileOpenSection === 'hospitals' && (
                                    <div className="mt-2 pl-2 space-y-2">
                                        <Link
                                            to="/hospitals"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            All Hospitals
                                        </Link>
                                        <Link
                                            to="/hospitals/lahore"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Lahore Hospitals
                                        </Link>
                                        <Link
                                            to="/hospitals/karachi"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Karachi Hospitals
                                        </Link>
                                        <Link
                                            to="/hospitals/islamabad"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Islamabad Hospitals
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* LABS (mobile dropdown) */}
                            <div>
                                <button
                                    type="button"
                                    onClick={() => toggleMobileSection('labs')}
                                    className="flex items-center justify-between w-full py-2 border-b text-gray-700 font-medium"
                                >
                                    <span>Labs & Diagnostics</span>
                                    <span className="text-gray-400 text-sm">
                                        {mobileOpenSection === 'labs' ? '−' : '+'}
                                    </span>
                                </button>
                                {mobileOpenSection === 'labs' && (
                                    <div className="mt-2 pl-2 space-y-2">
                                        <Link
                                            to="/labs"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            All Labs
                                        </Link>
                                        <Link
                                            to="/labs/lahore"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Lahore Labs
                                        </Link>
                                        <Link
                                            to="/labs/karachi"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Karachi Labs
                                        </Link>
                                        <Link
                                            to="/labs/islamabad"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Islamabad Labs
                                        </Link>
                                        <Link
                                            to="/labs/tests"
                                            className="block text-sm text-gray-700 hover:text-blue-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Lab Tests
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* SIMPLE LINKS (no dropdown) */}
                            <Link
                                to="/surgeries"
                                className="block py-2 border-b text-gray-700 font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Surgeries
                            </Link>
                            <Link
                                to="/blog"
                                className="block py-2 border-b text-gray-700 font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Health Blog
                            </Link>

                            {/* MOBILE BUTTONS */}
                            <div className="pt-4 border-t space-y-3">
                                <Link
                                    to="/register-doctor"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block w-full text-center bg-orange-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-orange-600 text-sm"
                                >
                                    Join as Doctor
                                </Link>

                                {isAuthenticated ? (
                                    <Link
                                        to="/dashboard"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block w-full text-center bg-indigo-900 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-800 text-sm"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <Link
                                        to="/login"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block w-full text-center bg-indigo-900 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-800 text-sm"
                                    >
                                        Login / SignUp
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </header>
    );
};

export default Header;
