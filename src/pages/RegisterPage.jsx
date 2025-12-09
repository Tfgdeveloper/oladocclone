// src/pages/RegisterPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser, getSpecialties } from '../services/api';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
        phone_number: '',
        city: '',
        role: 'patient', // Default role
        specialty_id: '',
    });
    const [specialties, setSpecialties] = useState([]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch specialties if the selected role is 'doctor'
        if (formData.role === 'doctor') {
            const fetchSpecialties = async () => {
                try {
                    const response = await getSpecialties();
                    setSpecialties(response.data);
                } catch (err) {
                    setError('Could not load specialties.');
                }
            };
            fetchSpecialties();
        }
    }, [formData.role]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Remove specialty_id if the role is not doctor
        const submissionData = { ...formData };
        if (submissionData.role !== 'doctor') {
            delete submissionData.specialty_id;
        }

        try {
            const response = await registerUser(submissionData);
            setSuccess(response.data.message); // Show the success/pending message from the backend
            // Redirect to login after a short delay
            setTimeout(() => navigate('/login'), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-md">
            <div className="bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-center mb-6">Create Your Account</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Role Selector */}
                    <div>
                        <label className="block text-gray-700 font-medium">I am a:</label>
                        <select name="role" value={formData.role} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-md mt-1">
                            <option value="patient">Patient</option>
                            <option value="doctor">Doctor / Surgeon</option>
                        </select>
                    </div>

                    <input type="text" name="full_name" placeholder="Full Name" onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                    <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                    <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                    <input type="tel" name="phone_number" placeholder="Phone Number" onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                    <input type="text" name="city" placeholder="City" onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                    
                    {/* Conditional Specialty Dropdown */}
                    {formData.role === 'doctor' && (
                        <div>
                            <label className="block text-gray-700 font-medium">Specialty:</label>
                            <select name="specialty_id" value={formData.specialty_id} onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded-md mt-1">
                                <option value="">Select your specialty</option>
                                {specialties.map(spec => (
                                    <option key={spec.id} value={spec.id}>{spec.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors">Register</button>
                </form>
                {error && <p className="mt-4 text-center text-red-500">{error}</p>}
                {success && <p className="mt-4 text-center text-green-500">{success}</p>}
            </div>
        </div>
    );
};

export default RegisterPage;