// src/pages/SpecialtiesListPage.jsx
import React, { useState, useEffect } from 'react';
import { getSpecialties } from '../services/api';
import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink, Element } from 'react-scroll';

// --- THE SINGLE SOURCE OF TRUTH FOR CITIES ---
// We define our top 10 cities + the special "Video Consultation" link here.
const topCities = [
    'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad',
    'Multan', 'Peshawar', 'Quetta', 'Gujranwala', 'Hyderabad',
    'Video Consultation' 
];

const SpecialtiesListPage = () => {
    const [specialties, setSpecialties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeSpecialty, setActiveSpecialty] = useState('');

    useEffect(() => {
        const fetchSpecialties = async () => {
            try {
                const response = await getSpecialties();
                const sortedSpecialties = response.data.sort((a, b) => a.name.localeCompare(b.name));
                setSpecialties(sortedSpecialties);
                if (sortedSpecialties.length > 0) {
                    setActiveSpecialty(sortedSpecialties[0].name);
                }
            } catch (err) {
                setError('Could not load specialties.');
            } finally {
                setLoading(false);
            }
        };
        fetchSpecialties();
    }, []);

    if (loading) return <div className="text-center p-10">Loading...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-12">
               
                
                <div className="flex flex-col md:flex-row gap-8">
                    
                    {/* Left Sticky Sidebar (No changes here) */}
                    <aside className="md:w-1/4 md:sticky top-24 self-start">
                        <div className="bg-white p-4 rounded-lg shadow-2xl ">
                            <h2 className="font-bold text-lg text-[#000066] mb-4">Top Specialities in Pakistan</h2>
                            <ul className="space-y-1 max-h-[70vh] overflow-y-auto">
                                {specialties.map(spec => (
                                    <li key={spec.id}>
                                        <ScrollLink to={spec.name} spy={true} smooth={true} offset={-100} duration={500} onSetActive={() => setActiveSpecialty(spec.name)} className={`cursor-pointer block p-2 rounded-md text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors ${activeSpecialty === spec.name ? 'bg-blue-100 text-blue-800 font-semibold' : ''}`}>
                                            Best {spec.name}
                                        </ScrollLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>

                    {/* Right Main Content */}
                    <main className="md:w-3/4 ">
                        {/* --- UPDATED CITIES SECTION (NOW USES topCities) --- */}
                        <Element name="cities" className="mb-10">
                            <div className="bg-[#EEEFF5] p-6 rounded-lg shadow-md ">
                                <h3 className="text-2xl font-bold  mb-4 text-[#000066]">Find the Best Doctors in Pakistan</h3>
                                <div className="flex flex-wrap gap-x-25 gap-y-3">
                                    {topCities.map(city => {
                                        const citySlug = city.toLowerCase().replace(/ /g, '-');
                                        return (
                                            <RouterLink
                                                key={city}
                                                to={city === 'Video Consultation' ? '/search?service=video' : `/pakistan/${citySlug}`}
                                                className="text-[#000066] underline hover:text-black text-sm py-1"
                                            >
                                                {city}
                                            </RouterLink>
                                        );
                                    })}
                                </div>
                            </div>
                        </Element>

                        {/* --- UPDATED SPECIALTIES SECTIONS (NOW USES topCities) --- */}
                        {specialties.map(spec => (
                            <Element key={spec.id} name={spec.name} className="mb-10">
                                <div className="bg-[#EEEFF5] p-6 rounded-lg shadow-md ">
                                    <h3 className="text-2xl font-bold text-[#000066] mb-4">Best {spec.name} in Pakistan</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                        {/* We filter out 'Video Consultation' here as it doesn't apply */}
                                        {topCities.filter(city => city !== 'Video Consultation').map(city => {
                                            const specialtySlug = spec.name.toLowerCase().replace(/ /g, '-');
                                            const citySlug = city.toLowerCase();
                                            return (
                                                <RouterLink key={city} to={`/pakistan/${citySlug}/${specialtySlug}`} className="text-[#000066] underline hover:text-black text-sm py-1">
                                                    {spec.name} in {city}
                                                </RouterLink>
                                            );
                                        })}
                                    </div>
                                </div>
                            </Element>
                        ))}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default SpecialtiesListPage;