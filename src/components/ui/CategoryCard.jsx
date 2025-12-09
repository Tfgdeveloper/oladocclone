// src/components/CategoryCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ linkTo, imageUrl, name }) => {
    return (
        <Link to={linkTo} className="group flex flex-col items-center text-center">
            {/* Main container for the circular icon area */}
            <div className="w-28 h-28 rounded-full bg-gray-100 flex items-center justify-center mb-3 overflow-hidden transition-all duration-300 group-hover:shadow-lg">
                
                {imageUrl ? (
                    // --- Case 1: An image URL is provided (for Specialties) ---
                    <img 
                        src={imageUrl} 
                        alt={name} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                    />
                ) : (
                    // --- Case 2: No image URL is provided (for Conditions) ---
                    <span className="text-4xl font-bold text-gray-400 transition-transform duration-300 group-hover:scale-110">
                        {name.charAt(0)}
                    </span>
                )}

            </div>

            {/* The text below the icon */}
            <h3 className="font-medium text-gray-700 transition-colors duration-300 group-hover:text-blue-600">
                {name.split(' ').map((word, index) => <div key={index}>{word}</div>)}
            </h3>
        </Link>
    );
};

export default CategoryCard;