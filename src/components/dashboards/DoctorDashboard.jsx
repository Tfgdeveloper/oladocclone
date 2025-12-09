// src/components/dashboards/DoctorDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { getMyDoctorProfile, updateMyDoctorProfile, getMyOfferedSurgeries, getAllSurgeries, addSurgeryToMyOfferings, removeSurgeryFromMyOfferings, addMySchedule, getMySchedules, deleteMySchedule } from '../../services/api';

const DoctorDashboard = () => {
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({});
    const [offeredSurgeries, setOfferedSurgeries] = useState([]);
    const [allSurgeries, setAllSurgeries] = useState([]);
    const [selectedSurgery, setSelectedSurgery] = useState('');
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [schedules, setSchedules] = useState([]);
    const [newSchedule, setNewSchedule] = useState({
    day_of_week: '1',
    start_time: '09:00',
    end_time: '17:00',
    slot_duration_minutes: 30
    });

    // A memoized function to fetch all necessary data
    const fetchData = useCallback(async () => {
        try {
            const profileRes = await getMyDoctorProfile();
            const offeredSurgeriesRes = await getMyOfferedSurgeries();
            const allSurgeriesRes = await getAllSurgeries();
            const schedulesRes = await getMySchedules();
            
            setProfile(profileRes.data);
            setFormData(profileRes.data); // Pre-fill form with existing data
            setOfferedSurgeries(offeredSurgeriesRes.data);
            setAllSurgeries(allSurgeriesRes.data);
            setSchedules(schedulesRes.data);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to load dashboard data.' });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateMyDoctorProfile(formData);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            fetchData(); // Refresh data
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update profile.' });
        }
    };

    const handleAddSurgery = async () => {
        if (!selectedSurgery) return;
        try {
            await addSurgeryToMyOfferings({ surgery_id: selectedSurgery });
            setMessage({ type: 'success', text: 'Surgery added to your offerings!' });
            fetchData(); // Refresh data
            setSelectedSurgery('');
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to add surgery.' });
        }
    };

    const handleRemoveSurgery = async (offeringId) => {
        if(window.confirm('Are you sure you want to remove this surgery from your offerings?')) {
            try {
                await removeSurgeryFromMyOfferings(offeringId);
                setMessage({ type: 'success', text: 'Surgery removed successfully!' });
                fetchData(); // Refresh data
            } catch (error) {
                setMessage({ type: 'error', text: 'Failed to remove surgery.' });
            }
        }
    };
    const handleNewScheduleChange = (e) => {
    setNewSchedule({ ...newSchedule, [e.target.name]: e.target.value });
};

const handleAddSchedule = async (e) => {
    e.preventDefault();
    console.log("--- ADD SCHEDULE BUTTON CLICKED ---"); // <-- ADD THIS LINE
    console.log("Data being sent:", newSchedule); // <-- ADD THIS LINE
    try {
        await addMySchedule(newSchedule);
        setMessage({ type: 'success', text: 'New schedule added!' });
        fetchData();
    } catch (error) {
        console.error("Error from API call:", error); // <-- ADD THIS LINE
        setMessage({ type: 'error', text: 'Failed to add schedule.' });
    }
};

const handleDeleteSchedule = async (scheduleId) => {
    if (window.confirm('Are you sure?')) {
        try {
            await deleteMySchedule(scheduleId);
            setMessage({ type: 'success', text: 'Schedule deleted!' });
            fetchData();
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to delete schedule.' });
        }
    }
};

    if (loading) return <div className="p-8">Loading your dashboard...</div>;

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-6">Doctor Dashboard</h1>
            {message.text && (
                <div className={`p-4 mb-4 rounded-md ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message.text}
                </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Edit Form */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Edit Your Profile</h2>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div>
                            <label className="block font-medium">Full Name</label>
                            <input type="text" name="full_name" value={formData.full_name || ''} onChange={handleChange} className="w-full p-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block font-medium">Phone Number</label>
                            <input type="text" name="phone_number" value={formData.phone_number || ''} onChange={handleChange} className="w-full p-2 border rounded-md" />
                        </div>
                         <div>
                            <label className="block font-medium">City</label>
                            <input type="text" name="city" value={formData.city || ''} onChange={handleChange} className="w-full p-2 border rounded-md" />
                        </div>
                         <div>
                            <label className="block font-medium">Years of Experience</label>
                            <input type="number" name="experience_years" value={formData.experience_years || ''} onChange={handleChange} className="w-full p-2 border rounded-md" />
                        </div>
                         <div>
                            <label className="block font-medium">Consultation Fee (Rs.)</label>
                            <input type="number" name="consultation_fee" value={formData.consultation_fee || ''} onChange={handleChange} className="w-full p-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block font-medium">Biography</label>
                            <textarea name="bio" value={formData.bio || ''} onChange={handleChange} rows="4" className="w-full p-2 border rounded-md"></textarea>
                        </div>
                        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">Save Changes</button>
                    </form>
                </div>

                {/* Surgeries Management */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Manage Surgeries</h2>
                    <div className="space-y-2 mb-4">
                        {offeredSurgeries.length > 0 ? (
                            offeredSurgeries.map(s => (
                                <div key={s.offering_id} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                                    <span>{s.surgery_name}</span>
                                    <button onClick={() => handleRemoveSurgery(s.offering_id)} className="text-red-500 hover:text-red-700">Remove</button>
                                </div>
                            ))
                        ) : <p>You have not added any surgeries.</p>}
                    </div>
                    <h3 className="text-lg font-medium mt-6 mb-2">Add a Surgery</h3>
                    <div className="flex space-x-2">
                       <select value={selectedSurgery} onChange={(e) => setSelectedSurgery(e.target.value)} className="flex-grow p-2 border rounded-md">
                            <option value="">Select a surgery...</option>
                            {allSurgeries.filter(s => !offeredSurgeries.find(os => os.id === s.id)).map(s => (
                                <option key={s.id} value={s.id}>{s.surgery_name}</option>
                            ))}
                        </select>
                        <button onClick={handleAddSurgery} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">Add</button>
                    </div>
                </div>
                {/* Schedule Management */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Manage Weekly Schedule</h2>
                    {/* Display existing schedules */}
                    <div className="space-y-2 mb-4">
                        {schedules.map(s => (
                            <div key={s.id} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                                <span>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][s.day_of_week]}: {s.start_time} - {s.end_time}</span>
                                <button onClick={() => handleDeleteSchedule(s.id)} className="text-red-500 hover:text-red-700">Delete</button>
                            </div>
                        ))}
                    </div>
                    {/* Form to add new schedule */}
                    <form onSubmit={handleAddSchedule} className="space-y-2">
                        <select name="day_of_week" onChange={handleNewScheduleChange} value={newSchedule.day_of_week} className="w-full p-2 border rounded-md">
                            <option value="1">Monday</option>
                            <option value="2">Tuesday</option>
                            <option value="3">Wednesday</option>
                            <option value="4">Thursday</option>
                            <option value="5">Friday</option>
                            <option value="6">Saturday</option>
                            <option value="0">Sunday</option>
                        </select>
                        <div className="flex gap-2">
                            <input type="time" name="start_time" onChange={handleNewScheduleChange} value={newSchedule.start_time} className="w-full p-2 border rounded-md" />
                            <input type="time" name="end_time" onChange={handleNewScheduleChange} value={newSchedule.end_time} className="w-full p-2 border rounded-md" />
                        </div>
                        <button type="submit" className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Add Time Slot</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;