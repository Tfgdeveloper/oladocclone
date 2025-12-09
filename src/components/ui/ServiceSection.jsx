// src/components/ServiceSection.jsx
import React, { useState } from 'react';
import ServiceCard from './ServiceCard';
import SearchModal from '../SearchModal';
import SpecialtiesModal from '../SpecialtiesModal';

// Define the data for the service cards
const services = [
    { title: 'Consult Online', description: 'Video call a specialist', imageSrc: 'https://oladoc.com/dist/images/online-now-home-2x_highly-compressed.webp', link: '',background:"#6060ff14" },
    { title: 'In-Clinic Appointments', description: 'Book an in-person visit', imageSrc: 'https://oladoc.com/dist/images/home-appt-2xx_compressed.webp', link: '',background:"#ffb1442e" },
    { title: 'Laboratory Tests', description: 'Book tests from top labs', imageSrc: 'https://oladoc.com/dist/images/home-lab-2x_compressed.webp?v=1764072492168', link: '/labs',background:"#5aac4514" },
    { title: 'Procedures & Surgeries', description: 'Plan your surgery', imageSrc: 'https://oladoc.com/dist/images/home-surgeries-2xx_compressed.webp?v=1764072492168', link: '/surgeries',background:"#ffdbd12e" },
    { title: 'Medicines', description: 'Order from pharmacies', imageSrc: 'https://oladoc.com/dist/images/medicine-home-card.webp?v=1764072492168', link: null,background:"#c6e4ff2e" }
];


const ServiceSection = () => {
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [isSpecialtiesOpen, setIsSpecialtiesOpen] = useState(false);
    return (
         <section className="mt-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {services.map(service => (
                    <div
                        key={service.title}
                        onClick={() => {
                            if (service.title === 'In-Clinic Appointments') {
                                setIsSearchModalOpen(true);
                            } 
                            
                            if (service.title === 'Consult Online') {
                                 setIsSpecialtiesOpen(true);
                                
                            } 
                        }}
                        className="cursor-pointer"
                    >
                        <ServiceCard {...service} />
                    </div>
                ))}
            </div>

            <SearchModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
            />
            <SpecialtiesModal
                isOpen={isSpecialtiesOpen}
                onClose={() => setIsSpecialtiesOpen(false)}
                city="Karachi" // or pass selected city from parent
                />
        </section>
        
    );
    
};


export default ServiceSection;