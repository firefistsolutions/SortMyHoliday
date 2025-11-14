'use client';

import React, { useState } from 'react';

export interface FilterState {
  region: string;
  duration: string;
  style: string;
}

interface TourFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onApplyFilters: () => void;
  onResetFilters: () => void;
}

const regions = [
  { value: '', label: 'All Regions' },
  { value: 'Europe', label: 'Europe' },
  { value: 'Asia', label: 'Asia' },
  { value: 'Africa', label: 'Africa' },
  { value: 'Americas', label: 'Americas' },
  { value: 'Oceania', label: 'Oceania' },
];

const durations = [
  { value: '', label: 'Any Duration' },
  { value: '1-3', label: '1-3 Days' },
  { value: '4-7', label: '4-7 Days' },
  { value: '8-14', label: '8-14 Days' },
  { value: '15+', label: '15+ Days' },
];

const styles = [
  { value: '', label: 'All Styles' },
  { value: 'Luxury', label: 'Luxury' },
  { value: 'Adventure', label: 'Adventure' },
  { value: 'Cultural', label: 'Cultural' },
  { value: 'Family', label: 'Family' },
  { value: 'Romantic', label: 'Romantic' },
];

export const TourFilters: React.FC<TourFiltersProps> = ({
  filters,
  onFilterChange,
  onApplyFilters,
  onResetFilters,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = filters.region || filters.duration || filters.style;

  return (
    <div className="tour-filters-wrapper bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-6 md:p-8 lg:p-10">
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden w-full flex items-center justify-between p-4 bg-[var(--off-white)] rounded-xl mb-4"
        aria-expanded={isOpen}
      >
        <span
          className="font-semibold text-[var(--primary-black)]"
          style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-lg)' }}
        >
          Filters
        </span>
        <svg
          className={`w-5 h-5 text-[var(--primary-black)] transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Filter Content */}
      <div
        className={`${
          isOpen ? 'block' : 'hidden'
        } md:block space-y-6 md:space-y-0 md:grid md:grid-cols-4 md:gap-6`}
      >
        {/* Region Filter */}
        <div className="flex-1">
          <label
            className="block mb-3 text-[var(--primary-black)] font-semibold"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
          >
            Region
          </label>
          <select
            value={filters.region}
            onChange={(e) => handleFilterChange('region', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[var(--primary-black)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-orange)] focus:border-transparent transition-all duration-300"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
          >
            {regions.map((region) => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </div>

        {/* Duration Filter */}
        <div className="flex-1">
          <label
            className="block mb-3 text-[var(--primary-black)] font-semibold"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
          >
            Duration
          </label>
          <select
            value={filters.duration}
            onChange={(e) => handleFilterChange('duration', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[var(--primary-black)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-orange)] focus:border-transparent transition-all duration-300"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
          >
            {durations.map((duration) => (
              <option key={duration.value} value={duration.value}>
                {duration.label}
              </option>
            ))}
          </select>
        </div>

        {/* Travel Style Filter */}
        <div className="flex-1">
          <label
            className="block mb-3 text-[var(--primary-black)] font-semibold"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
          >
            Travel Style
          </label>
          <select
            value={filters.style}
            onChange={(e) => handleFilterChange('style', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[var(--primary-black)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-orange)] focus:border-transparent transition-all duration-300"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
          >
            {styles.map((style) => (
              <option key={style.value} value={style.value}>
                {style.label}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 md:justify-end">
          <button
            onClick={onApplyFilters}
            className="w-full md:w-auto px-6 py-3 bg-[var(--accent-orange)] text-white font-semibold rounded-xl hover:bg-[var(--accent-orange-hover)] transition-all duration-300 shadow-[var(--shadow-accent)] hover:shadow-[var(--shadow-accent-hover)] hover:-translate-y-0.5"
            style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
          >
            Apply Filters
          </button>
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="w-full md:w-auto px-6 py-3 bg-[var(--off-white)] text-[var(--primary-black)] font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300"
              style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' }}
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

