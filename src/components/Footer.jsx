// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaTiktok } from 'react-icons/fa';
import { MdVerified, MdOutlineSupportAgent, MdSecurity } from 'react-icons/md';

// Placeholder images for App Store and Google Play badges
const appStoreBadge = 'images/appstore.png';
const googlePlayBadge = 'images/playstore.png';

// Reusable component for a single footer link column
const FooterColumn = ({ title, links }) => (
    <div>
        <h3 className="font-bold text-white mb-4 uppercase">{title}</h3>
        <ul className="space-y-2">
            {links.map(link => (
                <li key={link.name}>
                    <Link to={link.path} className="text-gray-400 hover:text-white hover:underline text-sm">
                        {link.name}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);

// Main Footer Component
const Footer = () => {
    // Data for the link columns
    const companyLinks = [
        { name: 'Privacy policy', path: '/privacy' }, { name: 'Delivery Policy', path: '/delivery' },
        { name: 'Refund Policy', path: '/refund' }, { name: 'Payment Terms', path: '/payment' },
        { name: 'Contact us', path: '/contact' }, { name: 'Terms of Use', path: '/terms' },
        { name: 'FAQs', path: '/faqs' }
    ];
    const cityLinks = [
        { name: 'Karachi', path: '/doctors/karachi' }, { name: 'Lahore', path: '/doctors/lahore' },
        { name: 'Islamabad', path: '/doctors/islamabad' }, { name: 'Rawalpindi', path: '/doctors/rawalpindi' },
        { name: 'Multan', path: '/doctors/multan' }, { name: 'Peshawar', path: '/doctors/peshawar' }
    ];
    const hospitalLinks = [
        { name: 'Doctors Hospital', path: '/hospital/1' }, { name: 'Hameed Latif Hospital', path: '/hospital/2' },
        { name: 'National Hospital', path: '/hospital/3' }, { name: 'Fatima Memorial Hospital', path: '/hospital/4' }
    ];
    const labTestLinks = [
        { name: 'MRI in Lahore', path: '/labs/mri/lahore' }, { name: 'X-RAY in Lahore', path: '/labs/xray/lahore' },
        { name: 'CT Scan in Lahore', path: '/labs/ctscan/lahore' }, { name: 'Ultrasound in Lahore', path: '/labs/ultrasound/lahore' }
    ];
    const moreLinks = [
        { name: 'Health Blog', path: '/blog' }, { name: 'For Doctors', path: '/for-doctors' },
        { name: 'Pharmacy', path: '/pharmacy' }, { name: 'Labs', path: '/labs' }
    ];

    return (
        <footer className="bg-[#222222] text-gray-300">
            {/* Main Footer Section */}
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
                    {/* Column 1: Oladoc Info & Company Links */}
                    <div className="lg:col-span-2">
                         <Link to="/" className="text-4xl font-bold mb-4 inline-block">
                            <img src="images/logofooter.png" className=""/>
                        </Link>
                        <p className="text-sm text-gray-400 mb-6">Book appointments with the best Doctors and Specialists.</p>
                        <FooterColumn title="Company" links={companyLinks} />
                    </div>
                    
                    {/* Column 2-5: Other Links */}
                    <FooterColumn title="Major Cities" links={cityLinks} />
                    <FooterColumn title="Top Hospitals" links={hospitalLinks} />
                    <FooterColumn title="Lab Test" links={labTestLinks} />
                    
                    {/* Column 6: More & Get the App */}
                    <div>
                        <FooterColumn title="More" links={moreLinks} />
                        <div className="mt-6">
                            <h3 className="font-bold text-white mb-4 uppercase">Get the oladoc App</h3>
                            <div className="">
                                <a href="#"><img src={appStoreBadge} alt="App Store" className="h-12 rounded-lg mb-3"/></a>
                                <a href="#"><img src={googlePlayBadge} alt="Google Play" className="h-12 rounded-lg"/></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trust Badges Section */}
            <div className="bg-[#222222] py-6">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-center items-center gap-8">
                    <div className="flex items-center gap-3">
                        <MdVerified className="text-green-500 text-3xl"/>
                        <div>
                            <p className="font-semibold text-white">PMDC Verified Doctors</p>
                            <p className="text-xs text-gray-400">Authentic & updated information</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <MdOutlineSupportAgent className="text-blue-500 text-3xl"/>
                        <div>
                            <p className="font-semibold text-white">Reliable Customer Support</p>
                            <p className="text-xs text-gray-400">7 days a week</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <MdSecurity className="text-yellow-500 text-3xl"/>
                        <div>
                            <p className="font-semibold text-white">Secure Online Payment</p>
                            <p className="text-xs text-gray-400">Secure checkout using SSL Certificate</p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Copyright & Social Media Section */}
            <div className="bg-[#222222] py-4 border-t border-white">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <p className="text-xs text-gray-500 mb-4 md:mb-0">
                        Copyright © 2015 - {new Date().getFullYear()} MediConnect Services, a subsidiary of MyDoctor Inc - All Rights Reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <p className="text-sm text-gray-400">Connect with us</p>
                        <a href="#" className="text-gray-400 hover:text-white"><FaFacebookF /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><FaInstagram /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><FaYoutube /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><FaLinkedinIn /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><FaTiktok /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;