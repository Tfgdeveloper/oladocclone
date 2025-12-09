// src/components/HospitalsDropdown.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ChevronDownIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="w-5 h-5 ml-1 text-gray-400"
    >
        <path
            fillRule="evenodd"
            d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z"
            clipRule="evenodd"
        />
    </svg>
);

const slugify = (str) =>
    str
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

const hospitalsData = [
    {
        cityLabel: 'Lahore Hospitals',
        cityName: 'Lahore',
        citySlug: 'lahore',
        hospitals: [
            'Doctors Hospital',
            'Hameed Latif Hospital',
            'Evercare Hospital',
            'Fatima Memorial Hospital',
            'Ittefaq Hospital',
        ],
    },
    {
        cityLabel: 'Karachi Hospitals',
        cityName: 'Karachi',
        citySlug: 'karachi',
        hospitals: [
            'South City Hospital',
            'Darul Sehat Hospital',
            'Patel Hospital',
            'Saifee Hospital',
            'Mamji Hospital',
        ],
    },
    {
        cityLabel: 'Islamabad Hospitals',
        cityName: 'Islamabad',
        citySlug: 'islamabad',
        hospitals: [
            'Shifa International Hospital',
            'Quaid-e-Azam International Hospital',
            'Maroof International Hospital',
            'Ali Medical Centre',
            'Islamabad Specialists Clinic',
        ],
    },
];

const hospitalMenuItems = hospitalsData.map((city) => ({
    name: city.cityLabel,
    path: `/hospitals/${city.citySlug}`,
    subItems: [
        ...city.hospitals.map((h) => ({
            name: h,
            path: `/hospitals/${city.citySlug}/${slugify(h)}`,
        })),
        {
            name: `All Hospitals in ${city.cityName}`,
            path: `/hospitals/${city.citySlug}`,
        },
    ],
}));

const hospitalsMenu = {
    title: 'Hospitals',
    sections: [
        {
            title: 'Find Hospitals by City',
            items: hospitalMenuItems,
        },
    ],
};

const NestedDropdownItem = ({ item, isOpen, onToggle }) => {
    const handleClick = (e) => {
        e.preventDefault();
        onToggle();
    };

    return (
        <div className="relative">
            <button
                onClick={handleClick}
                className="flex items-center justify-between hover:bg-gray-100 p-2 rounded-md w-full text-left"
            >
                {item.name}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-5 h-5 ml-1 text-gray-400"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {isOpen && (
                <div className="mt-0 w-full py-2 z-30">
                    {item.subItems.map((sub) => (
                        <Link
                            key={sub.name}
                            to={sub.path}
                            className="block px-4 py-2 text-sm border-b text-gray-700 hover:bg-gray-100"
                        >
                            {sub.name}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

const HospitalsDropdown = ({ isOpen, onToggle }) => {
    const [openNestedKey, setOpenNestedKey] = useState(null); // accordion inside

    useEffect(() => {
        if (!isOpen) {
            setOpenNestedKey(null);
        }
    }, [isOpen]);

    const handleNestedToggle = (key) => {
        setOpenNestedKey((prev) => (prev === key ? null : key));
    };

    return (
        <div className="relative">
            <button
                className="flex items-center text-gray-600 hover:text-blue-600 font-medium"
                onClick={onToggle}
            >
                {hospitalsMenu.title}
                <ChevronDownIcon />
            </button>

            {isOpen && (
                <div className="absolute top-full -ml-4 mt-2 w-auto bg-white shadow-lg rounded-md border z-20">
                    <div className="flex flex-col gap-4 p-0 h-auto max-h-[500px] py-6">
                        {hospitalsMenu.sections.map((section) => (
                            <div key={section.title} className="w-64 px-6">
                                <h3 className="font-semibold text-gray-800 mb-3">
                                    {section.title}
                                </h3>

                                <ul className="space-y-2">
                                    {section.items.map((item) => {
                                        const key = `${section.title}-${item.name}`;
                                        const hasSub = !!item.subItems;

                                        return (
                                            <li key={item.name} className="text-sm">
                                                {hasSub ? (
                                                    <NestedDropdownItem
                                                        item={item}
                                                        isOpen={openNestedKey === key}
                                                        onToggle={() => handleNestedToggle(key)}
                                                    />
                                                ) : (
                                                    <Link
                                                        to={item.path}
                                                        className="block hover:bg-gray-100 p-2 rounded-md"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HospitalsDropdown;
