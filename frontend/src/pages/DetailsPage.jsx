import React, { useEffect, useState, Suspense, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './DetailsPage.css'; // Import the CSS file
import {
    MagnifyingGlassIcon, PhotoIcon, ArrowLeftIcon, ArrowRightIcon,
    HeartIcon as HeartIconOutline, ArrowUturnLeftIcon, MapIcon, ClockIcon, Squares2X2Icon, ArrowTopRightOnSquareIcon, XMarkIcon
} from '@heroicons/react/24/outline';
import Recommendations from '../components/details/Recommendations';
import ItineraryPanel from '../components/details/ItineraryPanel';
import { useItinerary } from '../contexts/useItinerary';
import { useWishlist } from '../contexts/useWishlist';
import FallbackImage from '../components/FallbackImage';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// --- LOADING SPINNER --- (Unchanged)
const Spinner = () => (
    <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500"></div>
    </div>
);

// --- HELPER & SKELETON COMPONENTS --- (Unchanged)
const ImageIconPlaceholder = () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500">
        <PhotoIcon className="h-16 w-16" />
    </div>
);


// --- API HELPER FUNCTIONS ---

// ✅ MODIFIED to return the pagination object from Google's API
async function fetchGoogleNearbyPlaces(lat, lon, types) {
    if (!window.google) {
        console.error("Google Maps script not loaded.");
        return { results: [], pagination: null };
    }

    const location = new window.google.maps.LatLng(lat, lon);
    const service = new window.google.maps.places.PlacesService(document.createElement('div'));

    const request = {
        location: location,
        radius: '10000',
        types: types,
        rankBy: window.google.maps.places.RankBy.PROMINENCE,
    };

    return new Promise((resolve, reject) => {
        service.nearbySearch(request, (results, status, pagination) => {
            if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
                const formattedResults = results.map(p => ({
                    id: p.place_id,
                    name: p.name,
                    lat: p.geometry.location.lat(),
                    lon: p.geometry.location.lng(),
                    imageUrl: p.photos?.[0]?.getUrl({ maxWidth: 800, maxHeight: 600 }) || null,
                    rating: p.rating || 0,
                    reviews: p.user_ratings_total || 0,
                }));
                // Resolve with both the results and the pagination object
                resolve({ results: formattedResults, pagination });
            } else if (status === window.google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
                resolve({ results: [], pagination: null });
            } else {
                console.error(`Places service failed for type '${types.join(',')}' with status: ${status}`);
                reject(new Error(`Places service failed with status: ${status}`));
            }
        });
    });
}
// (Other API helpers are unchanged)
async function fetchWikimediaImages(name, limit = 5) {
    const cacheKey = `wikimedia_${name}_${limit}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);

    try {
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(name)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url&iiurlwidth=1280&format=json&origin=*`;
        const res = await fetch(url);
        const data = await res.json();
        if (!data?.query?.pages) return [];
        const images = Object.values(data.query.pages)
            .map(p => p.imageinfo?.[0]?.thumburl)
            .filter(Boolean);
        localStorage.setItem(cacheKey, JSON.stringify(images));
        return images;
    } catch (err) {
        console.error('Wikimedia fetch error:', err);
        return [];
    }
}
async function fetchWikipediaSummary(name) {
    const cacheKey = `wiki_summary_${name}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);

    try {
        const searchRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name)}&utf8=&format=json&origin=*`);
        const searchData = await searchRes.json();
        const pageTitle = searchData?.query?.search?.[0]?.title;
        if (!pageTitle) return null;

        const summaryRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(pageTitle)}`);
        if (!summaryRes.ok) return null;
        const summaryData = await summaryRes.json();
        localStorage.setItem(cacheKey, JSON.stringify(summaryData));
        return summaryData;
    } catch (err) {
        console.error('Wikipedia fetch error:', err);
        return null;
    }
}


// --- REUSABLE UI COMPONENTS (UNCHANGED) ---
const HeroSection = ({ name, summary, images, isLoading }) => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        fade: true,
        cssEase: 'linear',
        arrows: false,
    };

    if (isLoading) { return (<div className="flex justify-center items-center w-full h-[50vh] md:h-[60vh] rounded-b-2xl bg-gray-200 dark:bg-gray-800"><Spinner /></div>); }
    
    return (
        <div className="relative w-full h-[50vh] md:h-[60vh] rounded-b-2xl overflow-hidden shadow-2xl bg-gray-200 dark:bg-gray-800 transition-all duration-300 hero-slider-container">
            {images.length > 0 ? (
                <Slider {...settings}>
                    {images.map((image, index) => (
                        <div key={index}>
                            <FallbackImage src={image} alt={`${name} - slide ${index + 1}`} className="w-full h-full object-cover" query={name} />
                        </div>
                    ))}
                </Slider>
            ) : <ImageIconPlaceholder />}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-6 md:p-10">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">{name}</h1>
                <p className="mt-3 text-sm md:text-base text-white/90 max-w-2xl drop-shadow-md leading-relaxed">{summary?.extract ? summary.extract.substring(0, 200) + '...' : 'Discover the charm of this beautiful destination.'}</p>
            </div>
        </div>
    );
};

const LazyGoogleMap = React.lazy(() => import('@react-google-maps/api').then(module => ({ default: module.GoogleMap })));
// const libraries = ['places'];

// --- MAIN DETAILS PAGE COMPONENT ---
function DetailsPage() {
    const { searchQuery } = useParams();
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    // Map-related hooks and state are removed

    const [place, setPlace] = useState(null);
    const { items: itineraryItems, toggle: itineraryToggle } = useItinerary();
    const { add: wishlistAdd } = useWishlist();
    const [isLoading, setIsLoading] = useState(false);
    const [isPoiLoading, setIsPoiLoading] = useState(true);
    const [error, setError] = useState('');
    const [heroData, setHeroData] = useState({ summary: null, images: [] });
    const [thingsToDo, setThingsToDo] = useState([]);
    const [placesToStay, setPlacesToStay] = useState([]);
    const [foodAndDrink, setFoodAndDrink] = useState([]);
    // activeMarker and mapRef are removed

    const handleAddToItinerary = (item) => {
        try {
            itineraryToggle(item);
            // Simultaneously add to wishlist (best-effort)
            wishlistAdd(item);
        } catch (err) {
            console.error('Failed to add to itinerary/wishlist', err);
        }
    };
    
    const [attractionsPagination, setAttractionsPagination] = useState(null);
    const [lodgingPagination, setLodgingPagination] = useState(null);
    const [restaurantsPagination, setRestaurantsPagination] = useState(null);
    
    const [isFetchingMore, setIsFetchingMore] = useState({ attractions: false, lodging: false, restaurants: false });

    useEffect(() => {
        const decodedQuery = decodeURIComponent(searchQuery);
        const handleSearch = async (query) => {
            if (!query.trim()) return;
            setIsLoading(true);
            setIsPoiLoading(true);
            setError('');
            setPlace(null);
            setHeroData({ summary: null, images: [] });
            setThingsToDo([]);
            setPlacesToStay([]);
            setFoodAndDrink([]);
            try {
                const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
                const geoData = await geoRes.json();
                if (!geoData || geoData.length === 0) throw new Error('Location not found.');
                const topResult = geoData[0];
                const currentPlace = { name: topResult.display_name.split(',')[0], lat: parseFloat(topResult.lat), lon: parseFloat(topResult.lon) };
                setPlace(currentPlace);
                const [summary, images] = await Promise.all([ fetchWikipediaSummary(currentPlace.name), fetchWikimediaImages(`${currentPlace.name} cityscape`, 10), ]);
                setHeroData({ summary, images });
            } catch (err) {
                setError(err.message === 'Location not found.' ? `No results for "${query}". Try another location.` : 'Failed to load data. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };
        handleSearch(decodedQuery);
    }, [searchQuery]);

    useEffect(() => {
        if (!place) return; // Removed isMapSdkLoaded dependency

        const fetchAllPois = async () => {
            setIsPoiLoading(true);
            try {
                const { lat, lon } = place;
                const [attractionsData, hotelsData, restaurantsData] = await Promise.all([
                    fetchGoogleNearbyPlaces(lat, lon, ['tourist_attraction', 'museum', 'park']),
                    fetchGoogleNearbyPlaces(lat, lon, ['lodging']),
                    fetchGoogleNearbyPlaces(lat, lon, ['restaurant', 'cafe', 'bar']),
                ]);

                setThingsToDo(attractionsData.results);
                setAttractionsPagination(attractionsData.pagination);

                setPlacesToStay(hotelsData.results);
                setLodgingPagination(hotelsData.pagination);
                
                setFoodAndDrink(restaurantsData.results);
                setRestaurantsPagination(restaurantsData.pagination);

            } catch (err) {
                console.error('Error fetching Google Places data:', err);
                setError('Could not load points of interest.');
            } finally {
                setIsPoiLoading(false);
            }
        };
        
        fetchAllPois();
    }, [place]); // Removed isMapSdkLoaded dependency


    const handleCardClick = (item) => {
        // Map-related logic is removed
        console.log("Card clicked:", item.name);
    };
    
    const handleLoadMore = (category, pagination, setter) => {
        if (!pagination || !pagination.hasNextPage) return;

        setIsFetchingMore(prev => ({ ...prev, [category]: true }));

        // This function now relies on the Google Maps script being loaded via PlanMyTrip page
        // or another component. A more robust solution might involve a shared context for the script.
        if (!window.google || !window.google.maps || !window.google.maps.places) {
            console.error("Google Maps PlacesService is not available.");
            setError("Cannot load more places. Please try again later.");
            setIsFetchingMore(prev => ({ ...prev, [category]: false }));
            return;
        }

        pagination.nextPage((newResults, status, newPagination) => {
            if (status === window.google.maps.places.PlacesServiceStatus.OK && newResults) {
                const formattedResults = newResults.map(p => ({
                    id: p.place_id,
                    name: p.name,
                    lat: p.geometry.location.lat(),
                    lon: p.geometry.location.lng(),
                    imageUrl: p.photos?.[0]?.getUrl({ maxWidth: 800, maxHeight: 600 }) || null,
                    rating: p.rating || 0,
                    reviews: p.user_ratings_total || 0,
                }));

                setter(prev => [...prev, ...formattedResults]);
                
                if (category === 'attractions') setAttractionsPagination(newPagination);
                if (category === 'lodging') setLodgingPagination(newPagination);
                if (category === 'restaurants') setRestaurantsPagination(newPagination);
            }
            setIsFetchingMore(prev => ({ ...prev, [category]: false }));
        });
    };

    const allPois = useMemo(() => [...thingsToDo, ...placesToStay, ...foodAndDrink], [thingsToDo, placesToStay, foodAndDrink]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
            <Navbar />
            <main className="pt-16 pb-16">
                {error && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 rounded-lg bg-red-100 p-4 text-center text-sm text-red-700 dark:bg-red-900/30 dark:text-red-300">
                        {error}
                    </div>
                )}
                <HeroSection name={place?.name || 'Loading...'} summary={heroData.summary} images={heroData.images} isLoading={isLoading} />

                {!isLoading && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <div className="rounded-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur border border-gray-200 dark:border-gray-700 p-4 flex items-center gap-3 shadow-sm">
                                <ClockIcon className="w-5 h-5 text-green-600" />
                                <div>
                                    <div className="text-xs text-gray-500">Best time</div>
                                    <div className="text-sm font-semibold">Oct - Mar</div>
                                </div>
                            </div>
                            <div className="rounded-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur border border-gray-200 dark:border-gray-700 p-4 flex items-center gap-3 shadow-sm">
                                <MapIcon className="w-5 h-5 text-green-600" />
                                <div>
                                    <div className="text-xs text-gray-500">Nearby POIs</div>
                                    <div className="text-sm font-semibold">{allPois.length}</div>
                                </div>
                            </div>
                            <div className="rounded-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur border border-gray-200 dark:border-gray-700 p-4 flex items-center gap-3 shadow-sm">
                                <Squares2X2Icon className="w-5 h-5 text-green-600" />
                                <div>
                                    <div className="text-xs text-gray-500">Categories</div>
                                    <div className="text-sm font-semibold">To-do, Stay, Eat</div>
                                </div>
                            </div>
                            <div className="rounded-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur border border-gray-200 dark:border-gray-700 p-4 hidden md:flex items-center gap-3 shadow-sm">
                                <ArrowTopRightOnSquareIcon className="w-5 h-5 text-green-600" />
                                <div>
                                    <div className="text-xs text-gray-500">Plan & Go</div>
                                    <div className="text-sm font-semibold">Route planner</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Recommendations
                            isLoading={isPoiLoading}
                            
                            attractions={thingsToDo}
                            lodging={placesToStay}
                            restaurants={foodAndDrink}
                            
                            onCardClick={handleCardClick}
                            onAddToItinerary={handleAddToItinerary}
                            itineraryItems={itineraryItems}

                            onLoadMoreAttractions={() => handleLoadMore('attractions', attractionsPagination, setThingsToDo)}
                            onLoadMoreLodging={() => handleLoadMore('lodging', lodgingPagination, setPlacesToStay)}
                            onLoadMoreRestaurants={() => handleLoadMore('restaurants', restaurantsPagination, setFoodAndDrink)}
                            
                            hasMoreAttractions={attractionsPagination?.hasNextPage}
                            hasMoreLodging={lodgingPagination?.hasNextPage}
                            hasMoreRestaurants={restaurantsPagination?.hasNextPage}
                            
                            isFetchingMore={isFetchingMore}
                        />
                    </div>

                    {/* Right Column is now just the itinerary panel */}
                    {/* <div className="lg:col-span-1">
                        <div className="lg:sticky lg:top-24">
                            <ItineraryPanel />
                        </div>
                    </div> */}
                </div>
            </main>
            <Footer />

            <button
                id="details-button"
                className="fab"
                onClick={() => setIsPopoverOpen(prev => !prev)}
            >
                <MapIcon className="h-6 w-6" />
            </button>

            {isPopoverOpen && (
                <>
                    <div
                        className="popover-overlay"
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100vw',
                            height: '100vh',
                            background: 'rgba(0,0,0,0.18)',
                            zIndex: 999,
                        }}
                        onClick={() => setIsPopoverOpen(false)}
                    />
                    <div className={`popover-container open`}>
                        <div className="popover-header">
                            <h3>Itinerary Details</h3>
                            <button className="close-btn" onClick={() => setIsPopoverOpen(false)}>
                                <XMarkIcon className="h-6 w-6" />
                            </button>
                        </div>
                        <div className="popover-content">
                            <ItineraryPanel />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default DetailsPage;