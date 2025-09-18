import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom'; // Assuming you use react-router for navigation
import FallbackImage from './FallbackImage';

// --- ICONS ---
const SearchIcon = () => (
    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const NearbyIcon = () => (
    <svg className="h-6 w-6 text-gray-600 dark:text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
);


// --- MOCK DATA (Replace with your actual data fetching) ---
const sponsoredContent = {
    name: 'Abu Dhabi',
    description: 'Sponsored by Experience Abu Dhabi',
    imageUrl: 'https://images.unsplash.com/photo-1570222432892-d3f8a6190184?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    path: '/destinations/abu-dhabi'
};

const recentlyViewed = [
    { id: 1, name: 'Rome', location: 'Lazio, Italy', imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80', path: '/destinations/rome' },
    { id: 2, name: 'Antico Arco', location: 'Rome, Lazio, Italy', imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80', path: '/restaurants/antico-arco' },
    { id: 3, name: 'Vatican Museums, Sistine Chapel Tour...', location: 'Rome, Lazio, Italy', imageUrl: 'https://images.unsplash.com/photo-1605217822927-4a413d03706e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80', path: '/tours/vatican-tour' },
    { id: 4, name: 'Chicago River 90-Minute Architecture Tour', location: 'Chicago, United States', imageUrl: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80', path: '/tours/chicago-architecture' },
];


const GlobalSearch = () => {
    const [isFocused, setIsFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const searchContainerRef = useRef(null);

    // Effect to handle clicks outside the search component
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
                setIsFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleFocus = () => setIsFocused(true);

    // A small delay on blur allows for clicks on dropdown items
    const handleBlur = () => {
        setTimeout(() => {
            setIsFocused(false);
        }, 200);
    };

    return (
        <div ref={searchContainerRef} className="relative w-full max-w-lg font-sans">
            {/* --- Search Input Bar --- */}
            <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <SearchIcon />
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder="Places to go, things to do, hotels..."
                    className="w-full rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-3 pl-11 pr-4 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>

            {/* --- Search Dropdown --- */}
            {isFocused && (
                <div className="absolute top-full mt-2 w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-xl overflow-hidden z-10">
                    <div className="p-4 space-y-6">
                        {/* Nearby Section */}
                        <Link to="/nearby" className="flex items-center gap-4 p-2 -m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                           <div className="flex-shrink-0 bg-gray-100 dark:bg-gray-700 p-2 rounded-full">
                             <NearbyIcon />
                           </div>
                           <span className="font-semibold text-gray-800 dark:text-gray-100">Nearby</span>
                        </Link>

                        {/* Sponsored Section */}
                        <div className="space-y-3">
                            <Link to={sponsoredContent.path} className="flex items-center gap-4 p-2 -m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                <FallbackImage src={sponsoredContent.imageUrl} alt={sponsoredContent.name} className="h-12 w-12 rounded-md object-cover flex-shrink-0" query={sponsoredContent.name} />
                                <div>
                                    <p className="font-semibold text-gray-800 dark:text-gray-100">{sponsoredContent.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{sponsoredContent.description}</p>
                                </div>
                            </Link>
                        </div>
                        
                        <hr className="border-gray-200 dark:border-gray-700" />

                        {/* Recently Viewed Section */}
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Recently Viewed</h3>
                            {recentlyViewed.map((item) => (
                                <Link to={item.path} key={item.id} className="flex items-center gap-4 p-2 -m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                        <FallbackImage src={item.imageUrl} alt={item.name} className="h-12 w-12 rounded-md object-cover flex-shrink-0" query={item.name || item.location} />
                                    <div>
                                        <p className="font-semibold text-gray-800 dark:text-gray-100 truncate">{item.name}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.location}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GlobalSearch;