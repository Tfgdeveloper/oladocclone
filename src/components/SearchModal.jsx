// src/components/SearchModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSpecialties } from '../services/api';

// Import icons from react-icons
import { FiMapPin, FiSearch, FiX } from 'react-icons/fi';
import { VscTarget } from 'react-icons/vsc';

const SearchModal = ({ isOpen, onClose }) => {
    const [city, setCity] = useState('Karachi');
    const [searchTerm, setSearchTerm] = useState('');
    const [allSpecialties, setAllSpecialties] = useState([]);
    const [filteredResults, setFilteredResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const modalRef = useRef(null);
    const navigate = useNavigate();

    // Effect to fetch initial data when the modal opens
    useEffect(() => {
        if (isOpen) {
            const fetchInitialData = async () => {
                setIsLoading(true);
                try {
                    const specialtiesRes = await getSpecialties();
                    setAllSpecialties(specialtiesRes.data);
                    setFilteredResults(specialtiesRes.data); // Show all specialties initially
                } catch (error) {
                    console.error("Failed to fetch specialties for search modal", error);
                } finally {
                    setIsLoading(false);
                }
            };
            fetchInitialData();
        }
    }, [isOpen]);

    // Effect for live filtering as the user types
    useEffect(() => {
    if (searchTerm.trim() === '') {
        // Show only first 10 when no search input
        setFilteredResults(allSpecialties.slice(0, 10));
    } else {
        // Show all matching results when typing
        const lower = searchTerm.toLowerCase();
        const filtered = allSpecialties.filter(spec =>
            spec.name.toLowerCase().includes(lower)
        );
        setFilteredResults(filtered);
    }
}, [searchTerm, allSpecialties]);
    
    // Effect to close modal on 'Escape' key press
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handleDetectLocation = () => {
        alert("Location detection feature is under development!");
        // In a real app, you would use: navigator.geolocation.getCurrentPosition(...)
        // and a reverse geocoding API to get the city name.
    };
    
    const handleResultClick = (specialty) => {
        navigate(`/search?q=${encodeURIComponent(specialty.name)}&city=${encodeURIComponent(city)}`);
        onClose(); // Close the modal after navigating
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center pt-10">
            <div ref={modalRef} className="relative rounded-lg shadow-xl w-full max-w-2xl transform transition-all">
                <div className="p-6 bg-white rounded-t-md">
                    <div className="flex bg-white justify-center items-center">
                        <h2 className="text-xl font-semibold text-blue-900 text-center">Search for doctors</h2>
                        <button onClick={onClose} className="absolute right-3 text-gray-400 hover:text-gray-600">
                            <FiX size={24} />
                        </button>
                    </div>
                </div>
                
                {/* Search Inputs */}
                <div className="p-6 space-y-4 bg-white rounded-b-md">
                    <div className="flex items-center border border-black/20 rounded-lg p-3">
                        <FiMapPin className="text-gray-400 mr-3" />
                        <select
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full bg-transparent focus:outline-none border-none text-gray-700 font-medium"
                        >
                            <option>Karachi</option>
                            <option>Lahore</option>
                            <option>Islamabad</option>
                        </select>
                        <button onClick={handleDetectLocation} className="flex items-center text-blue-600 font-semibold ml-4 whitespace-nowrap">
                            <VscTarget className="mr-2" />
                            Detect
                        </button>
                    </div>
                    <div className="flex items-center border border-black/20  rounded-lg p-3">
                        <FiSearch className="text-gray-400 mr-3" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search for doctors, hospitals, specialties..."
                            className="w-full bg-transparent focus:outline-none border-none"
                            autoFocus // Automatically focus this input when the modal opens
                        />
                    </div>
                </div>

                {/* Live Search Results */}
                <div className="max-h-78 overflow-y-auto mt-2 bg-white ">
                    {isLoading ? (
                        <p className="p-4 text-center text-gray-500">Loading...</p>
                    ) : (
                        <ul>
                            {filteredResults.map(item => (
                                <li key={item.id} onClick={() => handleResultClick(item)} className="p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer border-b">
                                    <div className="flex items-center">
                                        <FiSearch className="text-gray-400 mr-4" />
                                        <span className="text-gray-800">{item.name}</span>
                                    </div>
                                    
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchModal;