import React, { useMemo, useState, useRef, useEffect } from 'react';
import { useJsApiLoader, GoogleMap, Marker, InfoWindow, Polyline } from '@react-google-maps/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useItinerary } from '../contexts/useItinerary';

const libraries = ['places'];

const Spinner = () => (
    <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500"></div>
    </div>
);

function PlanMyTrip() {
    const { items: itineraryItems, removeItem } = useItinerary();
    const [activeMarker, setActiveMarker] = useState(null);
    const mapRef = useRef(null);

    // --- NEW: State to store the user's current location ---
    const [userLocation, setUserLocation] = useState(null);

    const { isLoaded: isMapSdkLoaded, loadError } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        libraries: libraries,
    });
    
    // --- NEW: useEffect to fetch user's location on component mount ---
    useEffect(() => {
        // Check if the Geolocation API is supported by the browser
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (error) => {
                    // Handle cases where the user denies permission or an error occurs
                    console.error("Error getting user location:", error);
                    // You could display a notification to the user here
                }
            );
        } else {
            console.error("Geolocation is not supported by this browser.");
        }
    }, []); // Empty dependency array ensures this runs only once when the component mounts

    const mapCenter = useMemo(() => {
        if (itineraryItems.length > 0) {
            return { lat: itineraryItems[0].lat, lng: itineraryItems[0].lon };
        }
        // --- ENHANCEMENT: Center on user's location if available ---
        if (userLocation) {
            return userLocation;
        }
        return { lat: 20.5937, lng: 78.9629 }; // Default center of India
    }, [itineraryItems, userLocation]);

    useEffect(() => {
        if (mapRef.current && itineraryItems.length > 0) {
            const bounds = new window.google.maps.LatLngBounds();
            
            // Include user's location in the bounds if it exists
            if (userLocation) {
                bounds.extend(new window.google.maps.LatLng(userLocation.lat, userLocation.lng));
            }
            
            itineraryItems.forEach(item => {
                bounds.extend({ lat: item.lat, lng: item.lon });
            });
            
            // Avoid fitting bounds if there's only one point, as it can zoom in too far
            if (bounds.getNorthEast().equals(bounds.getSouthWest())) {
                 mapRef.current.setCenter(bounds.getCenter());
            } else {
                 mapRef.current.fitBounds(bounds);
            }
        }
    }, [itineraryItems, userLocation, isMapSdkLoaded]);

    const routePath = useMemo(() => {
        const path = itineraryItems.map(item => ({ lat: item.lat, lng: item.lon }));
        // --- ENHANCEMENT: Prepend user's location to the path to draw a line from them ---
        if (userLocation) {
            return [userLocation, ...path];
        }
        return path;
    }, [itineraryItems, userLocation]);

    const handleListItemClick = (item) => {
        setActiveMarker(item.id);
        if (mapRef.current) {
            mapRef.current.panTo({ lat: item.lat, lng: item.lon });
            mapRef.current.setZoom(14);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
            <Navbar />
            <main className="pt-24 pb-16 max-w-7xl mx-auto px-4 grid gap-8 lg:grid-cols-2">
                <div>
                    <h1 className="text-4xl font-bold mb-8">Plan Your Trip 🗺️</h1>
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-4">Your Itinerary</h2>
                        {itineraryItems.length === 0 ? (
                            <p className="text-center text-gray-500">Your itinerary is empty. Add some places to get started!</p>
                        ) : (
                            <ul className="space-y-4">
                                {itineraryItems.map((item, index) => (
                                    <li
                                        key={item.id}
                                        className="p-4 border rounded-lg dark:border-gray-700 flex justify-between items-center cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                        onClick={() => handleListItemClick(item)}
                                    >
                                        <div className="flex items-center space-x-4">
                                             {/* Add numbered label to the list to match the map marker */}
                                            <span className="flex items-center justify-center h-6 w-6 bg-blue-500 text-white rounded-full text-sm font-bold">{index + 1}</span>
                                            <div>
                                                <p className="font-semibold">{item.name}</p>
                                                <p className="text-sm text-gray-500">Rating: {item.rating}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeItem(item.id);
                                            }}
                                            className="text-red-500 hover:text-red-700 font-bold text-2xl"
                                            aria-label={`Remove ${item.name}`}
                                        >
                                            &times;
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
                <div className="lg:sticky lg:top-24 h-[60vh] lg:h-auto">
                    <div className="aspect-video w-full h-full rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
                        {!isMapSdkLoaded ? (
                            <div className="flex justify-center items-center w-full h-full bg-gray-200 dark:bg-gray-800">
                                <Spinner />
                            </div>
                        ) : loadError ? (
                            <div className="flex justify-center items-center w-full h-full bg-red-100 text-red-700">
                                Error loading map.
                            </div>
                        ) : (
                            <GoogleMap
                                mapContainerStyle={{ width: '100%', height: '100%' }}
                                center={mapCenter}
                                zoom={itineraryItems.length > 0 || userLocation ? 10 : 5}
                                onLoad={map => { mapRef.current = map; }}
                                onUnmount={() => { mapRef.current = null; }}
                                options={{ streetViewControl: false, mapTypeControl: false, fullscreenControl: false }}
                            >
                                {/* --- NEW: Add a special marker for the user's location --- */}
                                {userLocation && (
                                    <Marker
                                        position={userLocation}
                                        title="Your Location"
                                        icon={{
                                            url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
                                        }}
                                    />
                                )}
                                
                                {itineraryItems.map((item, index) => (
                                    <Marker
                                        key={item.id}
                                        position={{ lat: item.lat, lng: item.lon }}
                                        onClick={() => setActiveMarker(item.id)}
                                        label={(index + 1).toString()}
                                    />
                                ))}

                                {activeMarker && itineraryItems.find(p => p.id === activeMarker) && (
                                    <InfoWindow
                                        position={{ lat: itineraryItems.find(p => p.id === activeMarker).lat, lng: itineraryItems.find(p => p.id === activeMarker).lon }}
                                        onCloseClick={() => setActiveMarker(null)}
                                    >
                                        <div className="p-1 text-black font-semibold">{itineraryItems.find(p => p.id === activeMarker).name}</div>
                                    </InfoWindow>
                                )}
                                
                                {/* Polyline will now draw from the user to the first destination if location is available */}
                                {itineraryItems.length > 0 && (
                                    <Polyline
                                        path={routePath}
                                        options={{
                                            strokeColor: '#FF0000',
                                            strokeOpacity: 0.8,
                                            strokeWeight: 2,
                                        }}
                                    />
                                )}
                            </GoogleMap>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default PlanMyTrip;