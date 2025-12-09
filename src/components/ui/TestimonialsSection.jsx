// src/components/TestimonialsSection.jsx
import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';

import ReviewCard from './ReviewCard';
import { getApprovedReviews } from '../../services/api';

const TestimonialsSection = () => {
    const [reviews, setReviews] = useState([]);
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const res = await getApprovedReviews();
                setReviews(res.data);
            } catch (error) { console.error("Failed to fetch reviews"); }
        };
        fetchReviews();
    }, []);

    const sliderSettings = {
        dots: false,
        infinite: reviews.length > 2,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 640, settings: { slidesToShow: 1 } }
        ]
    };

    if (reviews.length === 0) return null;

    return (
        <section className="py-16">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl font-bold text-gray-800">Our Customers love us</h2>
                <p className="text-gray-600 mt-2 mb-12">Check out the reviews from our satisfied customers</p>
                <Slider {...sliderSettings}>
                    {reviews.map(review => <ReviewCard key={review.id} review={review} />)}
                </Slider>
            </div>
        </section>
    );
};

export default TestimonialsSection;