// src/components/DoctorCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa'; // For reviews

const DoctorCard = ({ doctor }) => {
    const placeholderImage = 'https://placehold.co/150';

    return (
        <div className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row gap-4">
            {/* Left: Image */}
            <div className="flex-shrink-0">
                <img src={doctor.profile_picture_url || placeholderImage} alt={doctor.full_name} className="w-32 h-32 rounded-full object-cover mx-auto" />
            </div>

            {/* Middle: Info */}
            <div className="flex-grow text-center sm:text-left">
                <h2 className="text-xl font-bold text-blue-800">{doctor.full_name}</h2>
                <p className="text-gray-600">{doctor.specialty_name}</p>
                <p className="text-sm text-gray-500 mt-1">{doctor.experience_years || 'No'} years experience</p>
                <div className="flex items-center justify-center sm:justify-start gap-1 mt-2 text-yellow-500">
                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    <span className="text-sm text-gray-500 ml-2">(123)</span>
                </div>
                <p className="text-sm text-gray-500 mt-2"><strong>Location:</strong> {doctor.area || doctor.city}</p>
            </div>

            {/* Right: Action Card */}
            <div className="flex-shrink-0 w-full sm:w-56 bg-gray-50/50 border rounded-lg p-4 flex flex-col justify-between text-center">
                <div>
                    <p className="font-semibold text-gray-700">Video Consultation</p>
                    <p className="text-lg font-bold text-green-600">Rs. {doctor.consultation_fee || 'N/A'}</p>
                </div>
                
                <div className="mt-4 space-y-2">
                    <Link to={`/doctor/${doctor.id}`} className="block w-full border border-blue-600 text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                        View Profile
                    </Link>
                    <button className="w-full bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Book Appointment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DoctorCard;