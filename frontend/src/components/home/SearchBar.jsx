import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';
import { SearchIcon } from '@heroicons/react/24/outline';

const SearchBar = () => {
    const navigate = useNavigate();
    const [autocomplete, setAutocomplete] = useState(null);
    const [query, setQuery] = useState('');

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        libraries: ['places'],
    });

    const onLoad = (autoC) => setAutocomplete(autoC);

    const onPlaceChanged = () => {
        if (autocomplete) {
            const place = autocomplete.getPlace();
            if (place && place.formatted_address) {
                const placeName = place.formatted_address.split(',')[0];
                setQuery(placeName);
                navigate(`/details/${encodeURIComponent(placeName)}`);
            }
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/details/${encodeURIComponent(query)}`);
        }
    };

    return (
        <form onSubmit={handleSearch} className="mt-8 w-full max-w-2xl mx-auto bg-gray-800/60 backdrop-blur-sm rounded-full p-2 shadow-lg">
            {isLoaded ? (
                <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
                    <div className="flex items-center">
                        <div className="pl-4 pr-2">
                            <SearchIcon className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search destinations, hotels, or activities..."
                            className="w-full bg-transparent text-white placeholder-gray-300 focus:outline-none focus:ring-0"
                            aria-label="Search destinations"
                        />
                        <button
                            type="submit"
                            className="ml-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                            aria-label="Search"
                        >
                            Search
                        </button>
                    </div>
                </Autocomplete>
            ) : (
                <div className="flex items-center animate-pulse h-[52px]">
                    <div className="pl-4 pr-2">
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="w-full h-6 bg-gray-700/50 rounded"></div>
                </div>
            )}
        </form>
    );
};

export default SearchBar;
