// src/components/Dropdown.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-1 text-gray-400">
        <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clipRule="evenodd" />
    </svg>
);

const Dropdown = ({ triggerText, items }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null); // Create a ref for the dropdown container

    // This effect handles closing the dropdown when clicking outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        // Add event listener when the dropdown is open
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        // Cleanup: remove event listener when the dropdown closes or component unmounts
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div className="relative" ref={dropdownRef}>
            {/* The button that triggers the dropdown */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center text-gray-600 hover:text-blue-600 font-medium"
            >
                {triggerText}
                <ChevronDownIcon />
            </button>

            {/* The dropdown menu itself */}
            {isOpen && (
                <div className="absolute top-full mt-2 w-64 bg-white shadow-lg rounded-md border z-20">
                    <ul className="py-2">
                        {items.map((item, index) => (
                            <li key={index}>
                                {item.isTitle ? (
                                    // Render a non-clickable title
                                    <h3 className="px-4 py-2 font-semibold text-blue-800 text-md">
                                        {item.name}
                                    </h3>
                                ) : (
                                    // Render a clickable Link
                                    <Link
                                        to={item.path}
                                        onClick={() => setIsOpen(false)} // Close dropdown on item click
                                        className="flex items-center justify-between w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                        {item.name}
                                        <ChevronDownIcon /> {/* Using the same icon for consistency */}
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Dropdown;