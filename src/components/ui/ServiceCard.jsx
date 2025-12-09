// src/components/ServiceCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ServiceCard = ({ title, description, imageSrc, link, background }) => {
    const navigate = useNavigate();
    
    const handleClick = () => {
        if (link) {
            navigate(link);
        } 
    };

    return (
        <div onClick={handleClick} className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className='flex justify-center' style={{ backgroundColor: background }}>
            <img src={imageSrc} alt={title} className="w-auto h-[161px] " />
            </div>
            <div className="p-4 ">
                <h3 className="font-bold text-gray-800">{title}</h3>
                <p className="text-sm text-gray-600 mt-1">{description}</p>
            </div>
        </div>
    );
};

export default ServiceCard;