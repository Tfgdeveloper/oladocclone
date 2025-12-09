// src/components/StarRating.jsx
import React from 'react';
import { FaStar } from 'react-icons/fa';

const StarRating = ({ rating, size = 20 }) => {
    return (
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, index) => (
                <FaStar
                    key={index}
                    size={size}
                    color={index < rating ? '#ffc107' : '#e4e5e9'}
                />
            ))}
        </div>
    );
};

export default StarRating;