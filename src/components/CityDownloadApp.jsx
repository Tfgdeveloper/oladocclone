// src/components/CityDownloadApp.jsx
import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

// Placeholder Images - Replace with your own in src/assets/
const appStoreBadge = '/images/appstore.png';
const googlePlayBadge = '/images/playstore.png';
const phoneMockup = 'https://oladoc.com/dist/images/city-listing-mobile.png';

const CityDownloadApp = () => {
    return (
        <div className="bg-blue-50 py-16 rounded-2xl mb-10 w-7xl">
            <div className="container mx-auto px-6" >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Left Side: Text and Download Links */}
                    <div>
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Download the oladoc App</h2>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center text-gray-700">
                                <FiCheckCircle className="text-blue-600 mr-3 flex-shrink-0" />
                                <span>Instant Video Consultation</span>
                            </li>
                            <li className="flex items-center text-gray-700">
                                <FiCheckCircle className="text-blue-600 mr-3 flex-shrink-0" />
                                <span>Exclusive Discounts on oladoc App</span>
                            </li>
                        </ul>
                        <p className="text-sm text-gray-500 mb-2">Get the oladoc App</p>
                        <div className="flex space-x-4">
                            <a href="#"><img src={appStoreBadge} alt="App Store" className="h-12"/></a>
                            <a href="#"><img src={googlePlayBadge} alt="Google Play" className="h-12"/></a>
                        </div>
                    </div>
                    {/* Right Side: Phone Mockup */}
                    <div className="flex justify-center">
                         <img src={phoneMockup} alt="Oladoc app on a phone" className="w-auto h-[400px] object-contain"/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CityDownloadApp;