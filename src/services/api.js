// src/services/api.js
import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://oladoccolnebeckend-production.up.railway.app/api',
});

apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// --- AUTH API CALLS ---
export const registerUser = (userData) => apiClient.post('/auth/register', userData);
export const loginUser = (credentials) => apiClient.post('/auth/login', credentials);

// --- PUBLIC API CALLS ---
export const getSpecialties = () => apiClient.get('/public/specialties');
export const findDoctorsBySpecialty = (specialtyId) => apiClient.get(`/public/doctors/specialty/${specialtyId}`);
export const getDoctorProfile = (doctorId) => apiClient.get(`/public/doctors/profile/${doctorId}`);
export const getDoctorOfferedSurgeries = (doctorId) => apiClient.get(`/public/doctors/${doctorId}/surgeries`);
export const getAllSurgeries = () => apiClient.get('/public/surgeries');
export const getDoctorAvailability = (doctorId, date) => apiClient.get(`/public/doctors/${doctorId}/availability?date=${date}`);
export const getConditions = () => apiClient.get('/public/conditions');
export const submitPartnerInquiry = (inquiryData) => apiClient.post('/public/partner-inquiry', inquiryData);
export const getApprovedReviews = () => apiClient.get('/public/reviews');
export const submitReview = (reviewData) => apiClient.post('/public/reviews', reviewData);
export const searchAllDoctors = (searchTerm) => apiClient.get(`/public/doctors/search?q=${searchTerm}`);
export const getCityPageData = (citySlug) => apiClient.get(`/public/city/${citySlug}`);
export const findDoctorsByPath = (citySlug, specialtySlug, filters = {}) => {
    // Create a query string from the filters object
    const params = new URLSearchParams(filters).toString();
    return apiClient.get(`/public/pakistan/${citySlug}/${specialtySlug}?${params}`);
};

// --- PATIENT API CALLS (Protected) ---
export const bookAppointment = (appointmentData) => apiClient.post('/patient/appointments', appointmentData);
export const getMyBookings = () => apiClient.get('/patient/my-bookings'); // <-- ADD THIS
// --- DOCTOR DASHBOARD API CALLS (Protected) ---
export const getMyDoctorProfile = () => apiClient.get('/doctors/profile/me');
export const updateMyDoctorProfile = (profileData) => apiClient.put('/doctors/profile/me', profileData);
export const getMyOfferedSurgeries = () => apiClient.get('/doctors/surgeries/my-offerings');
export const addSurgeryToMyOfferings = (surgeryData) => apiClient.post('/doctors/surgeries/my-offerings', surgeryData);
export const removeSurgeryFromMyOfferings = (offeringId) => apiClient.delete(`/doctors/surgeries/my-offerings/${offeringId}`);

// Schedule Management
export const getMySchedules = () => apiClient.get('/doctors/schedules/me');
export const addMySchedule = (scheduleData) => apiClient.post('/doctors/schedules/me', scheduleData);  // THIS MUST BE .post()
export const deleteMySchedule = (scheduleId) => apiClient.delete(`/doctors/schedules/me/${scheduleId}`);

// --- ADMIN DASHBOARD API CALLS (Protected) ---
export const getPendingUsers = () => apiClient.get('/admin/pending-users');
export const updateUserStatus = (userId, status) => apiClient.put(`/admin/users/${userId}/status`, { status });
export const addSpecialty = (specialtyData) => apiClient.post('/admin/specialties', specialtyData);
export const addSurgery = (surgeryData) => apiClient.post('/admin/surgeries', surgeryData);
export const getPartnerInquiries = () => apiClient.get('/admin/partner-inquiries');
export const getAllReviews = () => apiClient.get('/admin/reviews');
export const updateReviewStatus = (reviewId, status) => apiClient.put(`/admin/reviews/${reviewId}/status`, { status });
// --- LAB ADMIN DASHBOARD API CALLS (Protected) ---
export const getMyLabProfile = () => apiClient.get('/labs/profile/me');
export const updateMyLabProfile = (profileData) => apiClient.put('/labs/profile/me', profileData);
export const getMyOfferedTests = () => apiClient.get('/labs/offerings/me');
export const addTestToMyOfferings = (testData) => apiClient.post('/labs/offerings/me', testData);
export const getAllTestTypes = () => apiClient.get('/labs/test-types');

// --- HOSPITAL ADMIN DASHBOARD API CALLS (Protected) ---
export const getMyHospitalProfile = () => apiClient.get('/hospitals/dashboard/my-profile');
export const updateMyHospitalProfile = (profileData) => apiClient.put('/hospitals/dashboard/my-profile', profileData);
export const addDoctorToMyHospital = (doctorData) => apiClient.post('/hospitals/dashboard/doctors', doctorData);
