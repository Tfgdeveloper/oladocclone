// src/components/dashboards/HospitalDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { getMyHospitalProfile, updateMyHospitalProfile, searchAllDoctors, addDoctorToMyHospital } from '../../services/api';
import { FiSearch } from 'react-icons/fi';

const HospitalDashboard = () => {
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({});
    const [affiliatedDoctors, setAffiliatedDoctors] = useState([]);
    
    const [doctorSearchTerm, setDoctorSearchTerm] = useState('');
    const [searchedDoctors, setSearchedDoctors] = useState([]);
    
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    const fetchData = useCallback(async () => {
        try {
            const profileRes = await getMyHospitalProfile();
            setProfile(profileRes.data);
            setFormData(profileRes.data);
            setAffiliatedDoctors(profileRes.data.doctors || []);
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
            await updateMyHospitalProfile(formData);
            setMessage({ type: 'success', text: 'Hospital profile updated successfully!' });
            fetchData();
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update profile.' });
        }
    };

    const handleDoctorSearch = async () => {
        if (doctorSearchTerm.length < 3) {
            setSearchedDoctors([]);
            return;
        }
        try {
            const res = await searchAllDoctors(doctorSearchTerm);
            // Filter out doctors who are already affiliated
            const currentDoctorIds = new Set(affiliatedDoctors.map(d => d.id));
            setSearchedDoctors(res.data.filter(d => !currentDoctorIds.has(d.id)));
        } catch (error) {
            console.error("Failed to search for doctors");
        }
    };

    const handleAddDoctor = async (doctorId) => {
        try {
            await addDoctorToMyHospital({ doctor_user_id: doctorId });
            setMessage({ type: 'success', text: 'Doctor added to your hospital successfully!' });
            setDoctorSearchTerm('');
            setSearchedDoctors([]);
            fetchData(); // Refresh the entire dashboard
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to add doctor.' });
        }
    };

    if (loading) return <div className="p-8">Loading Hospital Dashboard...</div>;
    if (!profile) return <div className="p-8 text-red-500">Could not load your hospital profile. Please contact support.</div>;

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-6">Hospital Admin Dashboard</h1>
            {message.text && (
                <div className={`p-4 mb-6 rounded-md text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message.text}
                </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Edit Form */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Edit Your Hospital's Profile</h2>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="Hospital Name" />
                        <input type="text" name="city" value={formData.city || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="City" />
                        <input type="text" name="phone_number" value={formData.phone_number || ''} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="Phone Number" />
                        <textarea name="address" value={formData.address || ''} onChange={handleChange} rows="3" className="w-full p-2 border rounded-md" placeholder="Full Address"></textarea>
                        <textarea name="about" value={formData.about || ''} onChange={handleChange} rows="5" className="w-full p-2 border rounded-md" placeholder="About the hospital..."></textarea>
                        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">Save Changes</button>
                    </form>
                </div>

                {/* Doctors Management */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Manage Doctors</h2>
                    <h3 className="font-semibold text-gray-700 mb-2">Doctors at Your Hospital ({affiliatedDoctors.length})</h3>
                    <div className="space-y-2 mb-6 max-h-60 overflow-y-auto border p-2 rounded-md">
                        {affiliatedDoctors.length > 0 ? affiliatedDoctors.map(doc => (
                            <div key={doc.id} className="bg-gray-100 p-2 rounded text-sm">{doc.full_name} - <span className="text-gray-600">{doc.specialty_name}</span></div>
                        )) : <p className="text-gray-500 text-sm">No doctors affiliated yet.</p>}
                    </div>

                    <h3 className="font-semibold text-gray-700 mb-2">Add a Doctor</h3>
                    <div className="relative">
                        <input type="text" value={doctorSearchTerm} onChange={(e) => setDoctorSearchTerm(e.target.value)} onKeyUp={handleDoctorSearch} placeholder="Search doctor by name..." className="w-full p-2 border rounded-md pr-10" />
                        <FiSearch className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" />
                    </div>
                    {searchedDoctors.length > 0 && (
                         <div className="mt-2 border rounded-md max-h-48 overflow-y-auto">
                             {searchedDoctors.map(doc => (
                                 <div key={doc.id} className="p-2 flex justify-between items-center border-b last:border-b-0 hover:bg-gray-50">
                                     <div>
                                         <p className="font-medium">{doc.full_name}</p>
                                         <p className="text-xs text-gray-500">{doc.specialty_name}</p>
                                     </div>
                                     <button onClick={() => handleAddDoctor(doc.id)} className="bg-green-500 text-white text-xs px-2 py-1 rounded hover:bg-green-600">Add</button>
                                 </div>
                             ))}
                         </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HospitalDashboard;