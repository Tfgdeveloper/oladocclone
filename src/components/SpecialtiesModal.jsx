// src/components/SpecialtiesSearchModal.jsx
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { getSpecialties } from "../services/api";

const SpecialtiesSearchModal = ({ isOpen, onClose }) => {
  const [specialties, setSpecialties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const modalRef = useRef(null);

  // Fetch specialties when modal opens
  useEffect(() => {
    if (!isOpen) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await getSpecialties();
        const list = res?.data || [];
        setSpecialties(list);
        setFiltered(list);
      } catch (err) {
        // silent fail (no console logs)
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    setSearchTerm("");
  }, [isOpen]);

  // Live search filter
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFiltered(specialties);
    } else {
      const term = searchTerm.toLowerCase();
      setFiltered(
        specialties.filter((spec) =>
          spec.name.toLowerCase().includes(term)
        )
      );
    }
  }, [searchTerm, specialties]);

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center pt-10"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="relative bg-white rounded-xl shadow-xl w-full max-w-[786px] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-center px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-900 text-center">
            Find a doctor online
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-2 text-gray-400 hover:text-gray-600"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Search bar */}
        <div className="px-6 pt-4 pb-3 ">
          <div className="flex items-center border border-black/20 rounded-md px-3 py-2 bg-white">
            <FiSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for specialization"
              className="w-full bg-transparent focus:outline-none text-sm"
              autoFocus
            />
          </div>
        </div>

        {/* Scrollable list */}
        <div className="px-6 pb-6 pt-4 max-h-[420px] overflow-y-auto">
          {isLoading ? (
            <p className="text-center text-gray-500 py-8">Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No specializations found.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map((spec) => (
                <Link
                  key={spec.id}
                  to={`/doctors/specialty/${spec.id}`}
                  onClick={onClose}
                  className="border border-black/20 rounded-lg px-3 py-3 flex items-center gap-3 hover:border-blue-500 hover:shadow-sm transition"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {spec.image_url ? (
                      <img
                        src={spec.image_url}
                        alt={spec.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-semibold text-blue-600">
                        {spec.name?.charAt(0) || "?"}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-800">
                      {spec.name}
                    </span>
                    
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpecialtiesSearchModal;
