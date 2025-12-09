// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';

import { getSpecialties, getConditions } from '../services/api';

import { Link } from 'react-router-dom';

// Import reusable components
import ServiceSection from '../components/ui/ServiceSection'; // The section we just created
import SearchModal from '../components/SearchModal';

// Import icons for the hero's dummy search bar

import { VscLocation, VscSearch } from 'react-icons/vsc';
import CategoryCard from '../components/ui/CategoryCard';
import PartnersSection from '../components/PartnersSection';
import TestimonialsSection from '../components/ui/TestimonialsSection';
import { FiChevronRight } from 'react-icons/fi'; // Make sure you have react-icons installed




// Placeholder URL for the doctor image in the hero section
const DOCTOR_IMAGE_URL = 'https://oladoc.com/dist/images/banner-doc-2_highly-compressed.webp?v=1764072492168'; 

const HomePage = () => {
    const [specialties, setSpecialties] = useState([]);
    const [conditions, setConditions] = useState([]);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const featuredCities = ['Lahore', 'Karachi', 'Islamabad'];

    // useEffect hook for fetching specialties
    useEffect(() => {
        const fetchSpecialties = async () => {
            try {
                const response = await getSpecialties();
                setSpecialties(response.data);
            } catch (err) {
                console.error('Could not fetch specialties.', err);
            }
        };
        fetchSpecialties();
    }, []);

    // useEffect hook for fetching conditions
    useEffect(() => {
        const fetchConditions = async () => {
            try {
                const response = await getConditions(); // This will now work
                setConditions(response.data);
            } catch (err) {
                console.error('Could not fetch conditions.', err);
            }
        };
        fetchConditions();
    }, []);

    const featuredSpecialties = [
    'Dermatologist', 'Gynecologist', 'Urologist', 'Sexologist',
    'Internal Medicine Specialist', 'Child Specialist', 'Orthopedic Surgeon',
    'Eye Specialist', 'ENT Specialist', 'Cardiologist', 'Neurologist',
    'Nephrologist', 'Psychiatrist', 'Psychologist', 'Dentist',
    'Pulmonologist', 'Gastroenterologist'
];

// Dynamically create the columns for the main cities
const cityColumns = featuredCities.map(city => ({
    title: `Doctors in ${city}`,
    links: featuredSpecialties.map(specialty => {
        // Convert names to URL-friendly slugs (e.g., "Internal Medicine Specialist" -> "internal-medicine-specialist")
        const specialtySlug = specialty.toLowerCase().replace(/ /g, '-');
        const citySlug = city.toLowerCase();
        return {
            text: `Best ${specialty} in ${city}`,
            path: `/search?q=${specialtySlug}&city=${citySlug}` // This reuses our existing search page
        };
    })
}));

// Manually define the "Other Cities" column to match the screenshot's variety
const otherCitiesLinks = {
    title: 'Doctors in Other Cities',
    links: [
    { text: 'Best Nephrologist in Multan', path: '/search?q=nephrologist&city=multan' },
    { text: 'Best Pulmonologist in Multan', path: '/search?q=pulmonologist&city=multan' },
    { text: 'Best Cardiologist in Multan', path: '/search?q=cardiologist&city=multan' },
    { text: 'Best Neuro Physician in Multan', path: '/search?q=neuro physician&city=multan' },

    { text: 'Best Gynecologist in Peshawar', path: '/search?q=gynecologist&city=peshawar' },

    { text: 'Best Urologist in Faisalabad', path: '/search?q=urologist&city=faisalabad' },
    { text: 'Best Dentist in Faisalabad', path: '/search?q=dentist&city=faisalabad' },
    { text: 'Best Dermatologist in Faisalabad', path: '/search?q=dermatologist&city=faisalabad' },
    { text: 'Best Psychiatrist in Faisalabad', path: '/search?q=psychiatrist&city=faisalabad' },
    { text: 'Best Cardiologist in Faisalabad', path: '/search?q=cardiologist&city=faisalabad' },
    { text: 'Best Nutritionist in Faisalabad', path: '/search?q=nutritionist&city=faisalabad' },

    { text: 'Best Dermatologist in Gujranwala', path: '/search?q=dermatologist&city=gujranwala' },
    { text: 'Best Gynecologist in Gujranwala', path: '/search?q=gynecologist&city=gujranwala' },
    { text: 'Best Physiotherapist in Gujranwala', path: '/search?q=physiotherapist&city=gujranwala' },

    { text: 'Best Urologist in Peshawar', path: '/search?q=urologist&city=peshawar' },

    { text: 'Best Gynecologist in Quetta', path: '/search?q=gynecologist&city=quetta' }
]
};

// Combine all columns into one array
const allColumns = [...cityColumns, otherCitiesLinks];




    return (
        <div className='w-full bg-white'>
            <section className="relative flex flex-col  max-w-[1300px] mx-auto px-4 py-8 items-center bg-white">
                {/* HERO SECTION - INTEGRATED DIRECTLY INTO HOMEPAGE */}
                <div className="relative  bg-[linear-gradient(103deg,#ff9e15_-93.97%,#006_98.58%)] pt-12 pb-24 rounded-2xl overflow-hidden w-[90%]">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            {/* Left Side: Text and Search */}
                            <div className="text-center md:text-left">
                                <h1 className="text-4xl md:text-5xl font-semibold text-white leading-tight">
                                    Find and Book the <br />
                                    <span className="text-orange-400">Best Doctors</span> near you
                                </h1>
                                <div className="mt-4 inline-flex items-center bg-green-500/20 text-green-300 font-semibold px-3 py-1 rounded-full text-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-1"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                                    25K+ doctors
                                </div>

                                {/* Dummy Search Bar - Triggers the modal */}
                                <div onClick={() => setIsSearchModalOpen(true)} className="mt-8 bg-white rounded-lg shadow-lg flex items-center p-2 cursor-pointer">
                                    <div className="flex items-center p-2 border-r border-gray-200">
                                        <VscLocation />
                                        <span className="ml-2 font-semibold text-gray-700">Karachi</span>
                                    </div>
                                    <div className="flex items-center w-full p-2">
                                       <VscSearch className="text-gray-400 mr-3" />
                                       <span className="text-gray-400">Doctors, Hospitals, Conditions</span>
                                    </div>
                                    <div className="bg-orange-500 text-white font-bold px-6 py-3 rounded-md">
                                        Search
                                    </div>
                                </div>
                            </div>
                            {/* Right side is empty for the image to fill */}
                            <div className="hidden md:block"></div>
                        </div>
                    </div>
                    {/* Doctor Image - Absolutely Positioned */}
                    <div className="absolute bottom-0 right-0 h-full w-1/2 hidden md:block">
                        <img src={DOCTOR_IMAGE_URL} alt="Doctor" className="absolute bottom-0 right-0 h-[95%] w-auto object-cover" />
                    </div>
                </div>

                {/* REUSABLE SERVICE SECTION */}
                <ServiceSection />

                {/* SPECIALTIES SECTION */}
                <section className="mt-12 bg-white">
                    <div className='flex flex-row items-start justify-between'>
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
                        Consult best doctors online
                        </h2>
                        <Link
                            to="/specialties"
                            className="text-blue-600 font-semibold hover:underline text-lg mt-1.5"
                        >
                            View All
                        </Link>
                    </div>

                    {/* Only show first 2 rows of specialties */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
                        {specialties
                            .slice(0, 2 * 7) // 2 rows × 7 columns for largest screen (adjust automatically)
                            .map(spec => (
                                <Link 
                                    to={`/doctors/specialty/${spec.id}`} 
                                    key={spec.id}
                                    className="p-4 rounded-lg  hover:-translate-y-1 transition-transform duration-200 flex flex-col items-center text-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-3 overflow-hidden">
                                        <img 
                                            src={spec.image_url}
                                            alt={spec.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-semibold text-gray-700 text-sm">{spec.name}</h3>
                                </Link>
                            ))}
                    </div>

                    {/* SEE ALL BUTTON */}
                    <div className="text-center mt-8">
                        
                    </div>
                </section>

                <section className="w-full mt-16 bg-white">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">Search doctor by condition</h2>
                        <a href="/conditions" className="font-semibold text-blue-600 hover:underline">View All</a>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-x-5 gap-y-8">
                        <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/fever.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[20px]">Fever</span>
                        </div>

                         <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/fever.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[16px] text-[#232426] text-center">Fever</span>
                        </div>
                         <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/heart-attack.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[16px] text-[#232426] text-center">Heart Attack</span>
                        </div>
                         <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/pregnancy.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[16px] text-[#232426] text-center">Pregnancy</span>
                        </div>
                         <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/high-blood-pressure.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[16px] text-[#232426] text-center">High Blood Pressure</span>
                        </div>
                         <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/piles.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[16px] text-[#232426] text-center">Piles</span>
                        </div>
                         <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/diarrhea.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[16px] text-[#232426] text-center">Diarrhea</span>
                        </div>
                        <div className='flex flex-col justify-center items-center gap-3'>
                            <div className='bg-[#F4F4F4] p-7 rounded-full'>
                            <img src='https://d1t78adged64l7.cloudfront.net/dist/icons/conditions/v1/acne.png?v=1764072492168' className='w-[40px]'></img>
                            </div>
                            <span className="text-[16px] text-[#232426] text-center">Acne</span>
                        </div>
                        
                    </div>
                </section>

            </section>
            <section className="bg-white">
                <PartnersSection />
            </section>

            <section className="bg-white">
                <TestimonialsSection />
            </section>

             <section className="relative bg-white py-16 md:py-24 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    
                    {/* Left Side: Text and Download Buttons */}
                    <div className="flex flex-col relative z-10 text-center items-center justify-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center">
                            Download the <span className="text-[#000066]">oladoc App</span> 
                        </h2>
                        <p className="text-lg text-gray-600 mt-4 max-w-md mx-auto md:mx-0 text-center">
                            Download oladoc app today and avail exclusive health discounts.
                        </p>
                        <div className="mt-8 flex justify-center space-x-4">
                            <a href="#" aria-label="Get it on Google Play">
                                <img src="images/playstore.png" alt="Google Play" className="h-12 hover:opacity-90 transition-opacity" />
                            </a>
                            <a href="#" aria-label="Download on the App Store">
                                <img src="images/appstore.png" alt="App Store" className="h-12 hover:opacity-90 transition-opacity" />
                            </a>
                        </div>
                    </div>

                    {/* Right Side: Phone Mockup */}
                    <div className="relative z-10 flex justify-center">
                        <img 
                            src="https://oladoc.com/dist/images/download-app-mob_compressed.webp?v=1764072492168"
                            alt="Oladoc app on a phone" 
                            className="w-auto h-[600px] object-contain"
                        />
                    </div>
                </div>
            </div>

            {/* Background Orange Shape */}
            <div 
                className="absolute top-40 right-120 h-full w-[200px] rounded-t-full -rotate-60 bg-orange-400 transform origin-top-right z-0"
                aria-hidden="true"
            ></div>
             </section>

             <section className="bg-[#6060ff08] py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {allColumns.map(column => (
                        <div key={column.title}>
                            <h3 className="font-bold text-lg text-gray-800 mb-4">{column.title}</h3>
                            <ul className="space-y-3">
                                {column.links.slice(0, 16).map(link => ( // Show a max of 16 links per column
                                    <li key={link.text}>
                                        <Link to={link.path} className="group flex items-center text-gray-600 text-sm transition-colors">
                                            <FiChevronRight className="mr-2 text-[#000066] flex-shrink-0" />
                                            <span className="group-hover:underline">{link.text}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
             </section>


            
            
            {/* SEARCH MODAL */}
            <SearchModal 
                isOpen={isSearchModalOpen} 
                onClose={() => setIsSearchModalOpen(false)} 
            />
        </div>
    );
};

export default HomePage;