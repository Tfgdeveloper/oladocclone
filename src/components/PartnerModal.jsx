// src/components/PartnerModal.jsx
import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { submitPartnerInquiry } from '../services/api'; // We will add this to api.js

const PartnerModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({ name: '', company_name: '', contact_number: '', email: '' });
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage({ type: '', text: '' });
        try {
            const response = await submitPartnerInquiry(formData);
            setMessage({ type: 'success', text: response.data.message });
            setFormData({ name: '', company_name: '', contact_number: '', email: '' });
            setTimeout(onClose, 2000); // Close modal after 2 seconds on success
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Submission failed.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md transform transition-all relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <FiX size={24} />
                </button>
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-blue-900 mb-6">Partner with oladoc</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name (e.g Muhammad Hassam)" required className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                        <input type="text" name="company_name" value={formData.company_name} onChange={handleChange} placeholder="Company name (e.g oladoc)" required className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                        <input type="tel" name="contact_number" value={formData.contact_number} onChange={handleChange} placeholder="Contact number (e.g +92300xxxxxxx)" className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email (e.g hassam@company.com)" required className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                        <button type="submit" disabled={isSubmitting} className="w-full bg-blue-900 text-white font-bold py-3 rounded-md hover:bg-blue-800 transition-colors disabled:bg-gray-400">
                            {isSubmitting ? 'Submitting...' : 'Submit'}
                        </button>
                    </form>
                    {message.text && (
                        <p className={`mt-4 text-center ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                            {message.text}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PartnerModal;