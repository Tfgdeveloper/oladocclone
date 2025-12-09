// src/components/ReviewCard.jsx
import React from 'react';
import StarRating from './StarRating';

const ReviewCard = ({ review }) => {
    const placeholderAvatar = 'https://placehold.co/100x100/E0E7FF/4F46E5?text=U';
    return (
        <div className="bg-white rounded-xl shadow-lg p-8 mx-4 h-full flex flex-col justify-between text-center">
            <div>
                <div className="inline-block bg-orange-100 p-1 rounded-md mb-4">
                   <StarRating rating={review.rating} />
                </div>
                <p className="text-gray-600 italic">"{review.comment}"</p>
            </div>
            <div className="mt-6">
                <img src={review.avatar_url || placeholderAvatar} alt={review.patient_name} className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-orange-200" />
                <p className="font-semibold text-blue-900">{review.patient_name}</p>
            </div>
        </div>
    );
};

export default ReviewCard;