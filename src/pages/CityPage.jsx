// src/pages/CityPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { getCityPageData, getSpecialties } from '../services/api'; // getSpecialties might not be needed but good to have
import { Link as ScrollLink, Element } from 'react-scroll';

// Import the sections
import AboutHealthcare from '../components/AboutHealthcare';
import CityDownloadApp from '../components/CityDownloadApp';

// Placeholder for city background image - in a real app, you might get this from the API
const cityImages = {
    karachi: 'https://images.unsplash.com/photo-1588282322673-c31965a75c3e?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=3200',
    lahore: 'https://images.unsplash.com/photo-1563428459422-4323b6b3984c?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=3200',
    islamabad: 'https://images.unsplash.com/photo-1590321898824-34d1a4e10915?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=3200',
};

const cityContent = {
    karachi: {
        about: [
            "Karachi (کراچی) is the biggest and most populous city in Pakistan and the capital of the Sindh province. Also known as the “City of Lights”, it is located near the coastline of the Arabian sea and is a major industrial and financial hub. Karachi is known for its beaches, shopping malls, dining, as well as historical landmarks like Mazar-e-Quaid and Mohatta Palace Museum."
        ],
        backgroundImage: 'https://images.unsplash.com/photo-1588282322673-c31965a75c3e?q=80&w=2070'
    },
    lahore: {
        about: [
            "Lahore is the capital of the Pakistani province of Punjab. It is the country's 2nd largest city after Karachi and is known as the 'City of Gardens' due to its many parks and gardens.",
            "The city's healthcare infrastructure is one of the most developed in the country, featuring a mix of public and private hospitals that offer comprehensive medical services."
        ],
        backgroundImage: 'https://images.unsplash.com/photo-1563428459422-4323b6b3984c?q=80&w=1935'
    },
    islamabad: {
        about: [
            "Islamabad, the capital city of Pakistan, is known for its high standards of living, safety, and abundant greenery. It is a modern, planned city nestled against the backdrop of the Margalla Hills.",
            "Healthcare in Islamabad is characterized by its modern facilities and highly qualified medical professionals, serving residents, government employees, and diplomats."
        ],
        backgroundImage: 'https://images.unsplash.com/photo-1590321898824-34d1a4e10915?q=80&w=2070'
    },
    // Add content for your other top cities here...
    Rawalpindi: {
        about: ["Information about healthcare in this city is being updated. Please check back soon."],
        backgroundImage: 'https://images.unsplash.com/photo-1519923438161-413101b02553?q=80&w=2070'
    },
    Faisalabad: {
        about: ["Information about healthcare in this city is being updated. Please check back soon."],
        backgroundImage: 'https://images.unsplash.com/photo-1519923438161-413101b02553?q=80&w=2070'
    },
    Multan: {
        about: ["Information about healthcare in this city is being updated. Please check back soon."],
        backgroundImage: 'https://images.unsplash.com/photo-1519923438161-413101b02553?q=80&w=2070'
    },
    Peshawar: {
        about: ["Information about healthcare in this city is being updated. Please check back soon."],
        backgroundImage: 'https://images.unsplash.com/photo-1519923438161-413101b02553?q=80&w=2070'
    },
    Quetta: {
        about: ["Information about healthcare in this city is being updated. Please check back soon."],
        backgroundImage: 'https://images.unsplash.com/photo-1519923438161-413101b02553?q=80&w=2070'
    },
    Gujranwala: {
        about: ["Information about healthcare in this city is being updated. Please check back soon."],
        backgroundImage: 'https://images.unsplash.com/photo-1519923438161-413101b02553?q=80&w=2070'
    },
    Hyderabad: {
        about: ["Information about healthcare in this city is being updated. Please check back soon."],
        backgroundImage: 'https://images.unsplash.com/photo-1519923438161-413101b02553?q=80&w=2070'
    },
};


const CityPage = () => {
    const { citySlug } = useParams();
    const [pageData, setPageData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeSection, setActiveSection] = useState('specialists');
    const [showAllSpecialties, setShowAllSpecialties] = useState(false);
    const [showAllConditions, setShowAllConditions] = useState(false); // <-- ADD THIS LINE

    const currentCityContent = cityContent[citySlug] || cityContent.default;

    useEffect(() => {
        const fetchData = async () => {
            if (!citySlug) return;
            setLoading(true);
            try {
                const response = await getCityPageData(citySlug);
                setPageData(response.data);
            } catch (err) {
                setError('Could not load data for this city.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [citySlug]);

    // Updated sidebar links to include conditions
    const sidebarLinks = [
        { name: `Best Specialists`, target: 'specialists' },
        { name: `Disease Treatments`, target: 'conditions' },
        { name: `Best Hospitals`, target: 'hospitals' },
        { name: `Doctors Near Me`, target: 'near-me' },
    ];

    if (loading) return <div className="text-center p-10">Loading City Page...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div className="bg-[#FCFDFF] flex flex-col justify-center items-center ">
            {/* Hero Banner Section */}
            <div 
                className="w-[90%] h-[400px] rounded-xl mt-10 bg-cover bg-center text-white flex items-center justify-center md:items-end md:justify-start py-12 px-6 " 
                style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${currentCityContent.backgroundImage})` }}
            >
                <div className="text-center md:text-left">
                    <h1 className="text-5xl font-extrabold">Best Doctors in {pageData.cityName}</h1>
                    <p className="mt-2 text-lg">Book appointments with top specialists in {currentCityContent.about}.</p>
                </div>
            </div>
            

            {/* Main Content with Sticky Sidebar */}
            <div className="container mx-auto px-4 py-12 mb-10">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Left Sticky Sidebar */}
                    <aside className="md:w-1/3 lg:w-1/4 md:sticky top-24 self-start">
                        <div className="bg-white p-4 rounded-lg shadow-2xl">
                            <h2 className="font-bold text-lg text-[#000066] mb-4">Top Specialities in Pakistan</h2>
                            <ul className="space-y-2">
                                {sidebarLinks.map(link => (
                                    <li key={link.target}>
                                        <ScrollLink
                                            to={link.target} spy={true} smooth={true} offset={-100} duration={500}
                                            onSetActive={() => setActiveSection(link.target)}
                                            className={`cursor-pointer block p-2 rounded-md font-semibold ${activeSection === link.target ? ' text-[#000066]' : 'text-gray'}`}
                                        >
                                            {link.name}
                                        </ScrollLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>

                    {/* Right Main Content */}
                    <main className="md:w-2/3 lg:w-3/4">
                        <Element name="specialists" className="mb-10">
                            <div className="bg-[#EEEFF5] p-6 rounded-lg shadow-md ">
                                <h3 className="text-2xl font-bold text-[#000066] mb-4">Best Specialists in {pageData.cityName}</h3>
                                
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {/* 
                                        We use a conditional slice. 
                                        - If showAllSpecialties is true, we show the whole array.
                                        - If it's false, we only show the first 20 items.
                                    */}
                                    {pageData.allSpecialties.slice(0, showAllSpecialties ? pageData.allSpecialties.length : 20).map(spec => {
                                        const specialtySlug = spec.name.toLowerCase().replace(/ /g, '-');
                                        return (
                                            <RouterLink 
                                                key={spec.id} 
                                                to={`/pakistan/${citySlug}/${specialtySlug}`}
                                                className="text-[#000066] underline hover:text-black text-sm py-1"
                                            >
                                                Best {spec.name} in {pageData.cityName}
                                            </RouterLink>
                                        );
                                    })}
                                </div>

                                {/* --- "View All" / "Show Less" Button --- */}
                                {/* This button only appears if there are more than 20 specialties to show */}
                                {pageData.allSpecialties.length > 20 && (
                                    <div className="text-right mt-4">
                                        <button 
                                            onClick={() => setShowAllSpecialties(!showAllSpecialties)}
                                            className="font-semibold text-blue-600 hover:underline"
                                        >
                                            {showAllSpecialties ? 'Show Less' : 'View All'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </Element>

                        <Element name="conditions" className="mb-10">
                            <div className="bg-[#EEEFF5] p-6 rounded-lg shadow-md ">
                                <h3 className="text-2xl font-bold text-[#000066] mb-4">Disease Treatments in {pageData.cityName}</h3>
                                
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {/* 
                                        We use the same conditional slice logic.
                                        - If showAllConditions is true, we show the whole array.
                                        - If it's false, we show the first 10 items (or a number you prefer).
                                    */}
                                    {pageData.allConditions.slice(0, showAllConditions ? pageData.allConditions.length : 10).map(cond => {
                                        const specialty = pageData.allSpecialties.find(s => s.id === cond.specialty_id);
                                        if (!specialty) return null;
                                        
                                        const specialtySlug = specialty.name.toLowerCase().replace(/ /g, '-');
                                        return (
                                            <RouterLink 
                                                key={cond.id} 
                                                to={`/pakistan/${citySlug}/${specialtySlug}`}
                                                className="text-[#000066] underline hover:text-black text-sm py-1"
                                            >
                                                {cond.name} Treatment in {pageData.cityName}
                                            </RouterLink>
                                        );
                                    })}
                                </div>

                                {/* --- "View All" / "Show Less" Button for Conditions --- */}
                                {/* This button only appears if there are more than 10 conditions */}
                                {pageData.allConditions.length > 10 && (
                                    <div className="text-right mt-4">
                                        <button 
                                            onClick={() => setShowAllConditions(!showAllConditions)}
                                            className="font-semibold text-blue-600 hover:underline"
                                        >
                                            {showAllConditions ? 'Show Less' : 'View All'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </Element>

                        <Element name="hospitals" className="mb-10">
                           <div className="bg-[#EEEFF5] p-6 rounded-lg shadow-md ">
                                <h3 className="text-2xl font-bold text-[#000066] mb-4">Best Hospitals in {pageData.cityName}</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {pageData.topHospitals.map(hosp => (
                                        <RouterLink key={hosp.id} to={`/hospital/${hosp.id}`} className="text-[#000066] underline hover:text-black text-sm py-1">
                                            {hosp.name}
                                        </RouterLink>
                                    ))}
                                </div>
                            </div>
                        </Element>
                        
                        <Element name="near-me" className="mb-10">
                            <div className="bg-[#EEEFF5] p-6 rounded-lg shadow-md ">
                                <h3 className="text-2xl font-bold text-[#000066] mb-4">Doctors Near Me in {pageData.cityName}</h3>
                                
                                {/* We need to process the flat list of doctors into a grouped object */}
                                {(() => {
                                    // Group doctors by area
                                    const groupedByArea = pageData.doctorsByArea.reduce((acc, doctor) => {
                                        const area = doctor.area || 'Other';
                                        if (!acc[area]) {
                                            acc[area] = [];
                                        }
                                        acc[area].push(doctor);
                                        return acc;
                                    }, {});

                                    return (
                                        <div className="space-y-6">
                                            {/* Now, loop through the grouped object */}
                                            {Object.keys(groupedByArea).map(areaName => (
                                                <div key={areaName}>
                                                    <h4 className="font-bold text-lg text-blue-800 border-b pb-1 mb-3">{areaName}</h4>
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                                                        {groupedByArea[areaName].map(doctor => (
                                                            <RouterLink
                                                                key={doctor.id}
                                                                to={`/doctor/${doctor.id}`}
                                                                className="text-[#000066] underline hover:text-black text-sm py-1"
                                                            >
                                                                {doctor.full_name} - <span className="text-gray-500">{doctor.specialty_name}</span>
                                                            </RouterLink>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    );
                                })()}

                            </div>
                        </Element>

                    </main>
                </div>
            </div>
            <AboutHealthcare cityName={pageData.cityName} content={currentCityContent.about} />
            <CityDownloadApp />
        </div>
    );
};

export default CityPage;