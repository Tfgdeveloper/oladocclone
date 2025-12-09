// src/components/FilterSidebar.jsx
import React from 'react';

const FilterSidebar = ({ filters, onFilterChange }) => {
    return (
        <aside className="w-full md:w-1/4 lg:w-1/5">
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
                <h3 className="font-bold text-lg mb-4 border-b pb-2">Filters</h3>
                
                {/* Consultation Type Filter */}
                <div className="mb-4">
                    <h4 className="font-semibold mb-2">Consultation Type</h4>
                    <div className="space-y-2">
                        <label className="flex items-center"><input type="checkbox" name="consultationType" value="video" onChange={onFilterChange} checked={filters.consultationType === 'video'} className="mr-2"/> Video Consultation</label>
                        <label className="flex items-center"><input type="checkbox" name="consultationType" value="clinic" onChange={onFilterChange} checked={filters.consultationType === 'clinic'} className="mr-2"/> In-person Visit</label>
                    </div>
                </div>

                {/* Gender Filter */}
                <div className="mb-4">
                    <h4 className="font-semibold mb-2">Gender</h4>
                    <div className="space-y-2">
                        <label className="flex items-center"><input type="radio" name="gender" value="Male" onChange={onFilterChange} checked={filters.gender === 'Male'} className="mr-2"/> Male Doctor</label>
                        <label className="flex items-center"><input type="radio" name="gender" value="Female" onChange={onFilterChange} checked={filters.gender === 'Female'} className="mr-2"/> Female Doctor</label>
                    </div>
                </div>

                 {/* Fee Range Filter */}
                <div className="mb-4">
                    <h4 className="font-semibold mb-2">Fee Range (Rs.)</h4>
                    <div className="flex items-center gap-2">
                        <input type="number" name="minFee" value={filters.minFee} onChange={onFilterChange} placeholder="Min" className="w-1/2 p-2 border rounded-md"/>
                        <input type="number" name="maxFee" value={filters.maxFee} onChange={onFilterChange} placeholder="Max" className="w-1/2 p-2 border rounded-md"/>
                    </div>
                </div>
                
                <button onClick={() => onFilterChange(null, null, true)} className="w-full text-sm text-blue-600 hover:underline mt-4">
                    Clear All Filters
                </button>
            </div>
        </aside>
    );
};

export default FilterSidebar;