// src/components/LabsDropdown.jsx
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

// City-based labs
const labsCities = [
    {
        cityLabel: 'Lahore Labs',
        cityName: 'Lahore',
        citySlug: 'lahore',
        labs: ['Chughtai Lab', 'Shaukat Khanum Lab', 'Al-Nasar Lab'],
    },
    {
        cityLabel: 'Karachi Labs',
        cityName: 'Karachi',
        citySlug: 'karachi',
        labs: ['Aga Khan Lab', 'Dow Lab', 'Excel Lab'],
    },
    {
        cityLabel: 'Islamabad Labs',
        cityName: 'Islamabad',
        citySlug: 'islamabad',
        labs: ['Ali Medical Lab', 'Islamabad Diagnostic Centre', 'Advanced Labs'],
    },
];

const labsCityItems = labsCities.map((city) => ({
    name: city.cityLabel,
    path: `/labs/${city.citySlug}`,
    subItems: [
        ...city.labs.map((lab) => ({
            name: lab,
            path: `/labs/${city.citySlug}/${slugify(lab)}`,
        })),
        {
            name: `All Labs in ${city.cityName}`,
            path: `/labs/${city.citySlug}`,
        },
    ],
}));

// Lab tests (simple links, no nested dropdown per test)
const labTestsItems = [
    { name: 'CBC', path: '/labs/tests/cbc' },
    { name: 'Lipid Profile', path: '/labs/tests/lipid-profile' },
    { name: 'LFT', path: '/labs/tests/lft' },
    { name: 'Semen Analysis', path: '/labs/tests/semen-analysis' },
    { name: 'Thyroid Function Test', path: '/labs/tests/thyroid-function-test' },
    { name: 'All Lab Tests', path: '/labs/tests', isBold: true },
];

const labsMenu = {
    title: 'Labs and Diagnostics',
    sections: [
        {
            title: 'Find Labs by City',
            items: labsCityItems,
        },
        {
            title: 'Lab Tests',
            items: labTestsItems,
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

            {isOpen && item.subItems && (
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

const LabsDropdown = ({ isOpen, onToggle }) => {
    // openNestedKey controls which city dropdown is open
    const [openNestedKey, setOpenNestedKey] = useState(null);
    // isTestsOpen controls if the Lab Tests section is expanded
    const [isTestsOpen, setIsTestsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setOpenNestedKey(null);
            setIsTestsOpen(false);
        }
    }, [isOpen]);

    const handleNestedToggle = (key) => {
        // Close Lab Tests whenever a city dropdown is toggled
        setIsTestsOpen(false);
        setOpenNestedKey((prev) => (prev === key ? null : key));
    };

    const toggleTestsSection = () => {
        // Close all city dropdowns when Lab Tests is opened
        setOpenNestedKey(null);
        setIsTestsOpen((prev) => !prev);
    };

    return (
        <div className="relative">
            <button
                className="flex items-center text-gray-600 hover:text-blue-600 font-medium"
                onClick={onToggle}
            >
                {labsMenu.title}
                <ChevronDownIcon />
            </button>

            {isOpen && (
                <div className="absolute top-full -ml-4 mt-2 w-auto bg-white shadow-lg rounded-md border z-20">
                    <div className="flex flex-col gap-4 p-0 h-auto max-h-[500px] overflow-y-scroll py-6">
                        {labsMenu.sections.map((section) => {
                            // Section 1: Find Labs by City (accordion items)
                            if (section.title === 'Find Labs by City') {
                                return (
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
                                );
                            }

                            // Section 2: Lab Tests (single dropdown for the whole section)
                            if (section.title === 'Lab Tests') {
                                return (
                                    <div key={section.title} className="w-64 px-6">
                                        <button
                                            type="button"
                                            onClick={toggleTestsSection}
                                            className="flex items-center justify-between w-full font-semibold text-gray-800 mb-1"
                                        >
                                            <span>{section.title}</span>
                                            <span className="text-gray-400 text-sm">
                                                {isTestsOpen ? '−' : '+'}
                                            </span>
                                        </button>

                                        {isTestsOpen && (
                                            <ul className="space-y-2 mt-2">
                                                {section.items.map((item) => (
                                                    <li
                                                        key={item.name}
                                                        className={`${item.isBold ? 'font-semibold' : ''} text-sm`}
                                                    >
                                                        <Link
                                                            to={item.path}
                                                            className="block hover:bg-gray-100 p-2 rounded-md"
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                );
                            }

                            return null;
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LabsDropdown;
