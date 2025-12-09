// src/components/dashboards/LabDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { getMyLabProfile, updateMyLabProfile, getMyOfferedTests, getAllTestTypes, addTestToMyOfferings } from '../../services/api';

const LabDashboard = () => {
    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({});
    const [offeredTests, setOfferedTests] = useState([]);
    const [allTestTypes, setAllTestTypes] = useState([]);
    const [newOffering, setNewOffering] = useState({ test_id: '', price: '' });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    const fetchData = useCallback(async () => {
        try {
            const [profileRes, offeredTestsRes, allTestsRes] = await Promise.all([
                getMyLabProfile(),
                getMyOfferedTests(),
                getAllTestTypes()
            ]);
            
            setProfile(profileRes.data);
            setFormData(profileRes.data);
            setOfferedTests(offeredTestsRes.data);
            setAllTestTypes(allTestsRes.data);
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

    const handleOfferingChange = (e) => {
        setNewOffering({ ...newOffering, [e.target.name]: e.target.value });
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateMyLabProfile(formData);
            setMessage({ type: 'success', text: 'Lab profile updated successfully!' });
            fetchData();
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update profile.' });
        }
    };

    const handleAddTest = async (e) => {
        e.preventDefault();
        if (!newOffering.test_id || !newOffering.price) return;
        try {
            await addTestToMyOfferings(newOffering);
            setMessage({ type: 'success', text: 'Test offering added successfully!' });
            fetchData();
            setNewOffering({ test_id: '', price: '' });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to add test.' });
        }
    };
    
    if (loading) return <div className="p-8">Loading Lab Dashboard...</div>;

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-6">Lab Admin Dashboard</h1>
            {message.text && (
                <div className={`p-4 mb-4 rounded-md ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message.text}
                </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Edit Form */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Edit Lab Profile</h2>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div>
                            <label className="block font-medium">Lab Name</label>
                            <input type="text" name="lab_name" value={formData.lab_name || ''} onChange={handleChange} className="w-full p-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block font-medium">Contact Person</label>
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
                            <label className="block font-medium">Full Address</label>
                            <textarea name="address" value={formData.address || ''} onChange={handleChange} rows="3" className="w-full p-2 border rounded-md"></textarea>
                        </div>
                         <div className="flex items-center">
                            <input type="checkbox" id="is_home_sample_available" name="is_home_sample_available" checked={formData.is_home_sample_available || false} onChange={(e) => setFormData({...formData, is_home_sample_available: e.target.checked})} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
                            <label htmlFor="is_home_sample_available" className="ml-2 block text-sm text-gray-900">Home Sample Collection Available</label>
                        </div>
                        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">Save Changes</button>
                    </form>
                </div>

                {/* Test Offerings Management */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Manage Test Offerings</h2>
                    <div className="space-y-2 mb-4">
                        {offeredTests.length > 0 ? (
                            offeredTests.map(t => (
                                <div key={t.offering_id} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                                    <span>{t.test_name}</span>
                                    <span className="font-semibold">Rs. {t.price}</span>
                                </div>
                            ))
                        ) : <p>This lab is not offering any tests yet.</p>}
                    </div>
                    <h3 className="text-lg font-medium mt-6 mb-2">Add a New Test</h3>
                    <form onSubmit={handleAddTest} className="space-y-2">
                       <select name="test_id" value={newOffering.test_id} onChange={handleOfferingChange} className="w-full p-2 border rounded-md">
                            <option value="">Select a test...</option>
                            {allTestTypes.filter(t => !offeredTests.find(ot => ot.test_name === t.test_name)).map(t => (
                                <option key={t.id} value={t.id}>{t.test_name}</option>
                            ))}
                        </select>
                        <input type="number" name="price" value={newOffering.price} onChange={handleOfferingChange} placeholder="Price (Rs.)" className="w-full p-2 border rounded-md" />
                        <button type="submit" className="w-full mt-2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700">Add Test</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LabDashboard;