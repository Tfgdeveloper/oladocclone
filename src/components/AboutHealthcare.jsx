// src/components/AboutHealthcare.jsx
import React from 'react';

const AboutHealthcare = ({ cityName, content }) => {
    return (
        <div className="bg-gray-100 py-16 rounded-2xl mb-10">
            <div className="container mx-auto px-6 max-w-7xl ">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">About Healthcare in {cityName}</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                    {content.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutHealthcare;