// src/components/Breadcrumbs.jsx
import React from 'react';
import { Link } from 'react-router-dom';
const Breadcrumbs = ({ city, specialty }) => (
    <div className="text-sm text-gray-500 mb-2">
        <Link to="/" className="hover:underline">Home</Link>
        {city && <> <span className="mx-2">&gt;</span> <Link to={`/pakistan/${city.toLowerCase()}`} className="hover:underline">{city}</Link> </>}
        {specialty && <> <span className="mx-2">&gt;</span> <span className="font-semibold text-gray-700">{specialty}</span> </>}
    </div>
);
export default Breadcrumbs;