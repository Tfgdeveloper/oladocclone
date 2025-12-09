// src/components/DoctorsDropdown.jsx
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

const cities = [
    { name: 'Lahore', slug: 'lahore' },
    { name: 'Karachi', slug: 'karachi' },
    { name: 'Islamabad', slug: 'islamabad' },
];

const specialtiesList = [
    'Dermatologist',
    'Gynecologist',
    'Urologist',
    'Gastroenterologist',
    'Neurologist',
    'ENT Specialist',
    'Psychiatrist',
    'Pediatrician',
    'Dentist',
    'Sexologist',
];

const treatmentsList = [
    { name: 'Whitening Injections', slug: 'whitening-injections' },
    { name: 'Laser Hair Removal', slug: 'laser-hair-removal' },
    { name: 'Hydrafacial', slug: 'hydrafacial' },
    { name: 'MRI', slug: 'mri' },
    { name: 'CT Scan', slug: 'ct-scan' },
];

const conditionsList = [
    { name: 'Piles', slug: 'piles' },
    { name: 'Male Sexual Dysfunction', slug: 'male-sexual-dysfunction' },
];

const specialtyMenuItems = specialtiesList.map((specialty) => {
    const specialtySlug = specialty.toLowerCase().replace(/\s+/g, '-');

    return {
        name: specialty,
        path: `/doctors/specialty/${specialtySlug}`,
        subItems: cities.map((city) => ({
            name: `${specialty} in ${city.name}`,
            path: `/doctors/specialty/${specialtySlug}/${city.slug}`,
        })),
    };
});

const treatmentMenuItems = treatmentsList.map((t) => ({
    name: t.name,
    path: `/treatments/${t.slug}`,
    subItems: cities.map((city) => ({
            name: `${t.name} in ${city.name}`,
            path: `/treatments/${t.slug}/${city.slug}`,
    })),
}));

const conditionMenuItems = conditionsList.map((c) => ({
    name: c.name,
    path: `/conditions/${c.slug}`,
    subItems: cities.map((city) => ({
        name: `${c.name} in ${city.name}`,
        path: `/conditions/${c.slug}/${city.slug}`,
    })),
}));

const doctorsMenu = {
    title: 'Doctors',
    sections: [
        {
            title: 'Find doctor by Speciality',
            items: [
                ...specialtyMenuItems,
                { name: 'View all specialties', path: '/pakistan', isBold: true },
            ],
        },
        {
            title: 'Find doctor by Treatment',
            items: [
                ...treatmentMenuItems,
                { name: 'All Treatments', path: '/treatments', isBold: true },
            ],
        },
        {
            title: 'Find doctor by Condition',
            items: [
                ...conditionMenuItems,
                { name: 'All Conditions', path: '/conditions', isBold: true },
            ],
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

const DoctorsDropdown = ({ isOpen, onToggle }) => {
    const [openNestedKey, setOpenNestedKey] = useState(null); // accordion inside

    useEffect(() => {
        if (!isOpen) {
            setOpenNestedKey(null); // reset nested when main closes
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
                {doctorsMenu.title}
                <ChevronDownIcon />
            </button>

            {isOpen && (
                <div className="absolute top-full -ml-4 mt-2 w-auto bg-white shadow-lg rounded-md border z-20">
                    <div className="flex flex-col gap-4 p-0 h-[500px] overflow-y-scroll py-6">
                        {doctorsMenu.sections.map((section) => (
                            <div key={section.title} className="w-64 px-6">
                                <h3 className="font-semibold text-gray-800 mb-3">
                                    {section.title}
                                </h3>

                                <ul className="space-y-2">
                                    {section.items.map((item) => {
                                        const key = `${section.title}-${item.name}`;
                                        const hasSub = !!item.subItems;

                                        return (
                                            <li
                                                key={item.name}
                                                className={`${item.isBold ? 'font-semibold' : ''} text-sm`}
                                            >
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

export default DoctorsDropdown;
