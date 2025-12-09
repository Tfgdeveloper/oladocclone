// src/pages/DoctorProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getDoctorProfile, getDoctorOfferedSurgeries, getDoctorAvailability, bookAppointment } from '../services/api';
import { useAuth } from '../context/AuthContext';

const DoctorProfilePage = () => {
    // Hooks for managing component state and routing
    const { doctorId } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    // State for data fetched from the API
    const [doctor, setDoctor] = useState(null);
    const [surgeries, setSurgeries] = useState([]);
    const [availableSlots, setAvailableSlots] = useState([]);
    
    // State for user interactions
    const [selectedDate, setSelectedDate] = useState(new Date());
    
    // State for UI feedback
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [bookingStatus, setBookingStatus] = useState({ message: '', type: '' });

    // --- DATA FETCHING EFFECTS ---

    // Effect 1: Fetch the main doctor profile and their offered surgeries
    useEffect(() => {
        const fetchDoctorData = async () => {
            if (!doctorId) return;
            try {
                setLoading(true);
                setError('');
                
                const profilePromise = getDoctorProfile(doctorId);
                const surgeriesPromise = getDoctorOfferedSurgeries(doctorId);

                const [profileResponse, surgeriesResponse] = await Promise.all([profilePromise, surgeriesPromise]);

                setDoctor(profileResponse.data);
                setSurgeries(surgeriesResponse.data);
            } catch (err) {
                setError('Failed to load doctor profile. The doctor may not be available.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctorData();
    }, [doctorId]);

    // Effect 2: Fetch available time slots whenever the selected date changes
    useEffect(() => {
        const fetchAvailability = async () => {
            if (!doctorId || !selectedDate) return;
            const dateString = selectedDate.toISOString().split('T')[0]; // Format: YYYY-MM-DD
            try {
                const res = await getDoctorAvailability(doctorId, dateString);
                setAvailableSlots(res.data.availableSlots);
                setBookingStatus({ message: '', type: '' }); // Clear old booking status when date changes
            } catch (error) {
                console.error("Failed to fetch slots", error);
                setAvailableSlots([]);
            }
        };
        fetchAvailability();
    }, [doctorId, selectedDate]);


    // --- EVENT HANDLERS ---

    const handleBooking = async (slot) => {
        if (!isAuthenticated) {
            alert('Please login to book an appointment.');
            navigate('/login'); // Redirect to login page
            return;
        }

        if (window.confirm(`Confirm booking for ${selectedDate.toDateString()} at ${slot}?`)) {
            const appointment_time = `${selectedDate.toISOString().split('T')[0]} ${slot}:00`;
            try {
                await bookAppointment({ doctor_user_id: doctorId, appointment_time });
                setBookingStatus({ message: `Successfully booked for ${slot}!`, type: 'success' });
                
                // Refetch availability to remove the booked slot from the list
                const dateString = selectedDate.toISOString().split('T')[0];
                const res = await getDoctorAvailability(doctorId, dateString);
                setAvailableSlots(res.data.availableSlots);

            } catch (error) {
                setBookingStatus({ message: error.response?.data?.message || 'Booking failed.', type: 'error' });
            }
        }
    };


    // --- RENDER LOGIC ---

    if (loading) {
        return <div className="text-center p-10">Loading profile...</div>;
    }

    if (error) {
        return <div className="text-center p-10 text-red-500">{error}</div>;
    }

    if (!doctor) {
        return null; // Should not happen if everything is correct
    }
    
    const placeholderImage = 'https://placehold.co/150';

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to={-1} className="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to search results</Link>
            
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                <img src={doctor.profile_picture_url || placeholderImage} alt={doctor.full_name} className="w-40 h-40 rounded-full object-cover border-4 border-blue-200" />
                <div className="text-center md:text-left">
                    <h1 className="text-3xl font-bold text-gray-800">{doctor.full_name}</h1>
                    <p className="text-xl text-blue-600 font-semibold">{doctor.specialty_name}</p>
                    <p className="text-gray-600 mt-1">{doctor.experience_years || 'No'} years of experience</p>
                    <p className="text-gray-500">{doctor.city}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4">About Dr. {doctor.full_name.split(' ').pop()}</h2>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{doctor.bio || 'No biography available.'}</p>
                    <h2 className="text-2xl font-bold border-b pb-2 mt-8 mb-4">Surgeries Performed</h2>
                    {surgeries.length > 0 ? (
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            {surgeries.map(surgery => <li key={surgery.id}>{surgery.surgery_name}</li>)}
                        </ul>
                    ) : (
                        <p className="text-gray-500">This doctor has not listed any specific surgeries.</p>
                    )}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-lg shadow-md sticky top-8">
                        <h2 className="text-2xl font-bold border-b pb-2 mb-4">Book Appointment</h2>
                        <label className="font-semibold block text-gray-700">Select Date:</label>
                        <input 
                            type="date"
                            className="w-full p-2 border rounded-md mt-1 mb-4"
                            value={selectedDate.toISOString().split('T')[0]}
                            min={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setSelectedDate(new Date(e.target.value))}
                        />
                        <div className="grid grid-cols-3 gap-2">
                            {availableSlots.length > 0 ? (
                                availableSlots.map(slot => (
                                    <button key={slot} onClick={() => handleBooking(slot)} className="p-2 border rounded-md text-center bg-blue-100 hover:bg-blue-600 hover:text-white transition-colors">
                                        {slot}
                                    </button>
                                ))
                            ) : <p className="col-span-3 text-center text-gray-500">No slots available for this day.</p>}
                        </div>
                        {bookingStatus.message && (
                            <p className={`mt-4 text-center font-semibold ${bookingStatus.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                                {bookingStatus.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorProfilePage;