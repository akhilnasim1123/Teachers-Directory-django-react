import React from 'react';

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

const FilterStrip = ({ currentFilter, onFilterChange }) => {
    return (
        <div className="flex flex-wrap gap-1 justify-center py-4">
            <button
                onClick={() => onFilterChange('')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${currentFilter === ''
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
            >
                All
            </button>
            {alphabet.map(letter => (
                <button
                    key={letter}
                    onClick={() => onFilterChange(letter)}
                    className={`w-8 h-8 flex items-center justify-center text-sm font-medium rounded-md transition-colors ${currentFilter === letter
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                        }`}
                >
                    {letter}
                </button>
            ))}
        </div>
    );
};

export default FilterStrip;
