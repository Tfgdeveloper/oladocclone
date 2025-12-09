// src/components/dashboards/AdminDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { 
    getPendingUsers, 
    updateUserStatus, 
    getSpecialties, 
    addSpecialty, 
    getAllSurgeries, 
    addSurgery,
    getPartnerInquiries,
    getAllReviews,
    updateReviewStatus
     // Make sure this is imported
} from '../../services/api';

const AdminDashboard = () => {
    const [pendingUsers, setPendingUsers] = useState([]);
    const [specialties, setSpecialties] = useState([]);
    const [surgeries, setSurgeries] = useState([]);
    const [inquiries, setInquiries] = useState([]);
    
    const [newSpecialty, setNewSpecialty] = useState('');
    const [newSurgery, setNewSurgery] = useState({ name: '', description: '' });
    
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [reviews, setReviews] = useState([]);

    const fetchData = useCallback(async () => {
        try {
            // Use Promise.all to fetch all data in parallel for faster loading
            const [usersRes, specsRes, surgRes, inquiriesRes,reviewsRes] = await Promise.all([
                getPendingUsers(),
                getSpecialties(),
                getAllSurgeries(),
                getPartnerInquiries(),
                getAllReviews() 
            ]);
            setPendingUsers(usersRes.data);
            setSpecialties(specsRes.data);
            setSurgeries(surgRes.data);
            setInquiries(inquiriesRes.data);
            setReviews(reviewsRes.data);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to load all dashboard data.' });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleUserApproval = async (userId, status) => {
        if (!window.confirm(`Are you sure you want to ${status} this user?`)) return;
        try {
            await updateUserStatus(userId, status);
            setMessage({ type: 'success', text: `User has been ${status}.` });
            fetchData(); // Refresh the list
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update user status.' });
        }
    };

    const handleAddSpecialty = async (e) => {
        e.preventDefault();
        try {
            await addSpecialty({ name: newSpecialty });
            setMessage({ type: 'success', text: 'New specialty added successfully!' });
            setNewSpecialty('');
            fetchData(); // Refresh the list
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to add specialty.' });
        }
    };
    
    const handleAddSurgery = async (e) => {
        e.preventDefault();
        try {
            await addSurgery({ surgery_name: newSurgery.name, description: newSurgery.description });
            setMessage({ type: 'success', text: 'New surgery added successfully!' });
            setNewSurgery({ name: '', description: '' });
            fetchData(); // Refresh the list
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to add surgery.' });
        }
    };

    const handleReviewApproval = async (reviewId, status) => {
    if (!window.confirm(`Are you sure you want to ${status} this review?`)) return;
    try {
        await updateReviewStatus(reviewId, status);
        setMessage({ type: 'success', text: `Review has been ${status}.` });
        fetchData(); // Refresh all data
    } catch (error) {
        setMessage({ type: 'error', text: 'Failed to update review status.' });
    }
};
    
    const unreadInquiriesCount = inquiries.filter(i => !i.is_read).length;
    const pendingReviewsCount = reviews.filter(r => r.status === 'pending').length;

    if (loading) return <div className="p-8">Loading Admin Dashboard...</div>;

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Super Admin Dashboard</h1>
            
            {message.text && (
                <div className={`p-4 mb-6 rounded-md text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message.text}
                </div>
            )}

            {/* User Approval Section */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Pending User Approvals</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Name</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Role</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingUsers.length > 0 ? (
                                pendingUsers.map(user => (
                                    <tr key={user.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4">{user.full_name}</td>
                                        <td className="py-3 px-4">{user.email}</td>
                                        <td className="py-3 px-4 capitalize">{user.role.replace('_', ' ')}</td>
                                        <td className="py-3 px-4 flex gap-2">
                                            <button onClick={() => handleUserApproval(user.id, 'approved')} className="bg-green-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-green-600">Approve</button>
                                            <button onClick={() => handleUserApproval(user.id, 'rejected')} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-red-600">Reject</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="4" className="py-4 text-center text-gray-500">No pending users.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Partnership Inquiries Section */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-2 flex items-center">
                    Partnership Inquiries 
                    {unreadInquiriesCount > 0 && <span className="ml-3 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">{unreadInquiriesCount}</span>}
                </h2>
                 <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Company</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Contact Name</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Phone</th>
                            </tr>
                        </thead>
                         <tbody>
                            {inquiries.length > 0 ? (
                                inquiries.map(inq => (
                                    <tr key={inq.id} className={`border-b hover:bg-gray-50 ${!inq.is_read ? 'font-bold' : ''}`}>
                                        <td className="py-3 px-4">{inq.company_name}</td>
                                        <td className="py-3 px-4">{inq.name}</td>
                                        <td className="py-3 px-4">{inq.email}</td>
                                        <td className="py-3 px-4">{inq.contact_number}</td>
                                    </tr>
                                ))
                            ) : (
                                 <tr><td colSpan="4" className="py-4 text-center text-gray-500">No partnership inquiries yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Platform Data Management */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Manage Specialties</h2>
                    <ul className="list-disc list-inside mb-4 space-y-1 h-48 overflow-y-auto p-2 border rounded-md">
                        {specialties.map(spec => <li key={spec.id}>{spec.name}</li>)}
                    </ul>
                    <form onSubmit={handleAddSpecialty}>
                        <input type="text" value={newSpecialty} onChange={(e) => setNewSpecialty(e.target.value)} placeholder="New specialty name" className="p-2 border rounded-md w-full" required />
                        <button type="submit" className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700">Add Specialty</button>
                    </form>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Manage Surgeries</h2>
                     <ul className="list-disc list-inside mb-4 space-y-1 h-48 overflow-y-auto p-2 border rounded-md">
                        {surgeries.map(surg => <li key={surg.id}>{surg.surgery_name}</li>)}
                    </ul>
                    <form onSubmit={handleAddSurgery} className="space-y-2">
                        <input type="text" value={newSurgery.name} onChange={(e) => setNewSurgery({...newSurgery, name: e.target.value})} placeholder="New surgery name" className="p-2 border rounded-md w-full" required />
                        <textarea value={newSurgery.description} onChange={(e) => setNewSurgery({...newSurgery, description: e.target.value})} placeholder="Description (optional)" rows="2" className="p-2 border rounded-md w-full"></textarea>
                        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700">Add Surgery</button>
                    </form>
                </div>
            </div>
            {/* Pending reviews approval */}                
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-2 flex items-center">
                    Pending Customer Reviews
                    {pendingReviewsCount > 0 && <span className="ml-3 bg-orange-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">{pendingReviewsCount}</span>}
                </h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Patient Name</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Rating</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Comment</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviews.filter(r => r.status === 'pending').length > 0 ? (
                                reviews.filter(r => r.status === 'pending').map(review => (
                                    <tr key={review.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium">{review.patient_name}</td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center">
                                                <span className="text-yellow-500 font-bold">{review.rating}</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-yellow-500 ml-1"><path fillRule="evenodd" d="M10.868 2.884c.321-.772 1.415-.772 1.736 0l1.83 4.401 4.753.39c.845.073 1.18.976.544 1.58l-3.532 3.242.975 4.88c.157.78-.73 1.383-1.442.99l-4.144-2.262-4.143 2.262c-.713.393-1.6-.21-1.442-.99l.975-4.88-3.532-3.242c-.636-.595-.301-1.507.544-1.58l4.753-.39 1.83-4.401z" clipRule="evenodd" /></svg>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-600 max-w-sm truncate">{review.comment}</td>
                                        <td className="py-3 px-4 flex gap-2">
                                            <button onClick={() => handleReviewApproval(review.id, 'approved')} className="bg-green-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-green-600">Approve</button>
                                            <button onClick={() => handleReviewApproval(review.id, 'rejected')} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-red-600">Reject</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="4" className="py-4 text-center text-gray-500">No pending reviews.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;