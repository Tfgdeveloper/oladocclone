// src/pages/DoctorListPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { findDoctorsByPath } from '../services/api'; // We'll primarily use this one now
import DoctorCard from '../components/DoctorCard';
import FilterSidebar from '../components/FilterSidebar';
import Breadcrumbs from '../components/Breadcrumbs'; // A new simple component

const DoctorListPage = () => {
    const { citySlug, specialtySlug } = useParams();
    const [doctors, setDoctors] = useState([]);
    const [pageInfo, setPageInfo] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State for all filters
    const [filters, setFilters] = useState({
        consultationType: '',
        gender: '',
        minFee: '',
        maxFee: ''
    });

    // Function to handle any change in the filter sidebar
    const handleFilterChange = (e, value, isClear = false) => {
        if (isClear) {
            setFilters({ consultationType: '', gender: '', minFee: '', maxFee: '' });
            return;
        }
        
        const { name, type, checked } = e.target;
        let val = (type === 'checkbox') ? (checked ? e.target.value : '') : e.target.value;
        
        // Special handling for radio buttons to allow unchecking
        if(type === 'radio' && filters[name] === val) {
            val = '';
        }

        setFilters(prev => ({ ...prev, [name]: val }));
    };

    // Use useCallback to memoize the fetch function
    const fetchDoctors = useCallback(async () => {
        if (!citySlug || !specialtySlug) return;
        setLoading(true);
        setError(null);
        try {
            // Pass filters as query parameters
            const response = await findDoctorsByPath(citySlug, specialtySlug, filters);
            setDoctors(response.data.doctors);
            setPageInfo({ 
                cityName: response.data.cityName,
                specialtyName: response.data.specialtyName
            });
        } catch (err) {
            setError('Could not find doctors for this search.');
        } finally {
            setLoading(false);
        }
    }, [citySlug, specialtySlug, filters]); // Re-fetch whenever filters change

    useEffect(() => {
        fetchDoctors();
    }, [fetchDoctors]);

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumbs city={pageInfo.cityName} specialty={pageInfo.specialtyName} />
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Best {pageInfo.specialtyName}s in {pageInfo.cityName}
            </h1>
            
            <div className="flex flex-col md:flex-row gap-8">
                <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
                
                <main className="w-full md:w-3/4 lg:w-4/5">
                    {loading && <p>Loading...</p>}
                    {error && <p className="text-red-500">{error}</p>}
                    {!loading && doctors.length === 0 && (
                        <p className="text-gray-600">No doctors found matching your criteria. Try clearing the filters.</p>
                    )}
                    <div className="space-y-6">
                        {doctors.map(doctor => (
                            <DoctorCard key={doctor.id} doctor={doctor} />
                        ))}
                    </div>
                    {/* Pagination would go here */}
                </main>
            </div>
        </div>
    );
};

export default DoctorListPage;