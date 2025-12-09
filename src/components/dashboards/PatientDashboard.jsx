// src/components/dashboards/PatientDashboard.jsx
import React, { useState, useEffect } from 'react';
import { getMyBookings } from '../../services/api';

const PatientDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await getMyBookings();
                setBookings(response.data);
            } catch (err) {
                setError('Could not fetch your appointments.');
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading) return <div className="p-8">Loading your appointments...</div>;
    if (error) return <div className="p-8 text-red-500">{error}</div>;

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-6">My Appointments</h1>

            {bookings.length > 0 ? (
                <div className="space-y-4">
                    {bookings.map(booking => (
                        <div key={booking.appointment_id} className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
                            <div>
                                <p className="font-bold text-lg text-blue-600">{booking.doctor_name}</p>
                                <p className="text-gray-600">{booking.specialty_name}</p>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800">
                                    {new Date(booking.appointment_time).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}
                                </p>
                                <p className="text-right capitalize font-medium text-green-600">{booking.status}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white p-8 rounded-lg shadow-md text-center">
                    <p className="text-gray-600">You have no upcoming appointments.</p>
                </div>
            )}
        </div>
    );
};

export default PatientDashboard;