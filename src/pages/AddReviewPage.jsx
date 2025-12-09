// src/pages/AddReviewPage.jsx
import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { submitReview } from '../services/api'; // We'll add this to api.js

const AddReviewPage = () => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [name, setName] = useState('');
    const [comment, setComment] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            setMessage({ type: 'error', text: 'Please provide a star rating.' });
            return;
        }
        setIsSubmitting(true);
        try {
            const response = await submitReview({ patient_name: name, rating, comment });
            setMessage({ type: 'success', text: response.data.message });
            setName(''); setComment(''); setRating(0);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to submit review.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-8 max-w-2xl">
            <div className="bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-center mb-6">Write a Review</h1>
                <p className="text-center text-gray-600 mb-6">Share your experience with us and help others make better decisions.</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex justify-center text-3xl gap-2">
                        {[...Array(5)].map((_, index) => {
                            const currentRating = index + 1;
                            return (
                                <label key={index}>
                                    <input type="radio" name="rating" value={currentRating} onClick={() => setRating(currentRating)} className="hidden" />
                                    <FaStar
                                        className="cursor-pointer"
                                        color={currentRating <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
                                        onMouseEnter={() => setHover(currentRating)}
                                        onMouseLeave={() => setHover(0)}
                                    />
                                </label>
                            );
                        })}
                    </div>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" required className="w-full p-3 border rounded-md" />
                    <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share details of your experience" rows="5" required className="w-full p-3 border rounded-md"></textarea>
                    <button type="submit" disabled={isSubmitting} className="w-full bg-blue-900 text-white font-bold py-3 rounded-md hover:bg-blue-800 disabled:bg-gray-400">
                        {isSubmitting ? 'Submitting...' : 'Submit Review'}
                    </button>
                </form>
                {message.text && <p className={`mt-4 text-center ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{message.text}</p>}
            </div>
        </div>
    );
};

export default AddReviewPage;