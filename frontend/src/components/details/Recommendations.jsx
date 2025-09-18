import React, { useState, useEffect } from 'react';
import FallbackImage from '../FallbackImage';
import toast from 'react-hot-toast';
import {
    MapPinIcon,
    BuildingOffice2Icon,
    ShoppingCartIcon,
    SparklesIcon,
} from '@heroicons/react/24/outline';

// --- HELPER: SKELETON COMPONENT FOR LOADING STATE (Unchanged) ---
const CardSkeleton = () => (
    <div className="w-full">
        <div className="animate-pulse rounded-md bg-gray-200 dark:bg-gray-700 aspect-[4/3] w-full rounded-xl"></div>
        <div className="animate-pulse rounded-md bg-gray-200 dark:bg-gray-700 h-5 w-3/4 mt-3 mb-2"></div>
        <div className="animate-pulse rounded-md bg-gray-200 dark:bg-gray-700 h-4 w-1/2"></div>
    </div>
);

// --- HELPER: CARD COMPONENT FOR DISPLAYING A PLACE ---
const InfoCard = ({ item, onCardClick, onAddToItinerary, itineraryItems = [] }) => {
    const isSaved = itineraryItems.some(i => i.id === item.id);
    const handleToggleItinerary = (e) => {
        e.stopPropagation();
        onAddToItinerary(item);
        if (isSaved) {
            toast.error(`${item.name} removed from itinerary.`, { position: 'bottom-right' });
        } else {
            toast.success(`${item.name} added to itinerary!`, { position: 'bottom-right' });
        }
    };

    return (
        <div
            className="w-full group cursor-pointer transition-transform duration-200 hover:scale-105"
            onClick={() => onCardClick(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onCardClick(item)}
            aria-label={`View details for ${item.name}`}
        >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-lg mb-3 border border-gray-200 dark:border-gray-700">
                {item.imageUrl ? (
                    <FallbackImage src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" query={item.name || item.location} />
                ) : <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500"><SparklesIcon className="h-16 w-16" /></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white truncate">{item.name}</h3>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mt-1">
                <span className="font-semibold text-gray-800 dark:text-gray-200">{item.rating}</span>
                <span className="ml-1">({item.reviews.toLocaleString()} reviews)</span>
            </div>
            <div className="mt-2 flex gap-2">
                <button onClick={handleToggleItinerary} className={`text-xs px-3 py-1.5 rounded-md font-semibold transition-colors ${isSaved ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}>
                    {isSaved ? 'Remove' : 'Add to Itinerary'}
                </button>
            </div>
        </div>
    );
};


/**
 * A presentational component that displays categorized recommendations
 * with "Load More" functionality.
 */
const Recommendations = ({
    isLoading,
    attractions,
    lodging,
    restaurants,
    onCardClick,
    onAddToItinerary,
    itineraryItems = [],
    // ✅ NEW PROPS for "Load More" functionality
    onLoadMoreAttractions,
    hasMoreAttractions,
    onLoadMoreLodging,
    hasMoreLodging,
    onLoadMoreRestaurants,
    hasMoreRestaurants,
    isFetchingMore
}) => {
    const [activeCategory, setActiveCategory] = useState('Attractions');
    // ✅ NEW STATE to manage how many items are visible per category
    const [visibleCounts, setVisibleCounts] = useState({
        'Attractions': 6,
        'Places to Stay': 6,
        'Restaurants': 6,
    });

    // ✅ ENHANCED to include all data and functions needed per category
    const firstItemIdsKey = `${attractions[0]?.id || ''}_${lodging[0]?.id || ''}_${restaurants[0]?.id || ''}`;
    useEffect(() => {
        setVisibleCounts({ 'Attractions': 6, 'Places to Stay': 6, 'Restaurants': 6 });
    }, [firstItemIdsKey]);

    const recommendationCategories = {
        'Attractions': { 
            data: attractions, 
            icon: MapPinIcon, 
            hasMore: hasMoreAttractions, 
            loadMore: onLoadMoreAttractions,
            isFetching: isFetchingMore.attractions
        },
        'Places to Stay': { 
            data: lodging, 
            icon: BuildingOffice2Icon, 
            hasMore: hasMoreLodging, 
            loadMore: onLoadMoreLodging,
            isFetching: isFetchingMore.lodging
        },
        'Restaurants': { 
            data: restaurants, 
            icon: ShoppingCartIcon, 
            hasMore: hasMoreRestaurants, 
            loadMore: onLoadMoreRestaurants,
            isFetching: isFetchingMore.restaurants
        },
    };

    const activeInfo = recommendationCategories[activeCategory];
    const activeData = activeInfo?.data || [];
    const visibleCount = visibleCounts[activeCategory];

    // ✅ NEW HANDLER for the "Load More" button
    const handleShowMore = () => {
        const totalLoaded = activeData.length;
        // If there are more items in the current batch that are hidden, show them.
        if (visibleCount < totalLoaded) {
            setVisibleCounts(prev => ({ ...prev, [activeCategory]: prev[activeCategory] + 6 }));
        } 
        // Otherwise, if there's a next page on the API, fetch it.
        else if (activeInfo.hasMore) {
            activeInfo.loadMore();
        }
    };
    
    // Determine if the "Load More" button should be visible
    const canLoadMore = !isLoading && (visibleCount < activeData.length || activeInfo?.hasMore);

    return (
        <section>
            {/* Filter Tabs (Unchanged) */}
            <div className="flex items-center border-b border-gray-200 dark:border-gray-700 mb-6">
                {Object.entries(recommendationCategories).map(([name, { icon }]) => {
                    const Icon = icon;
                    return (
                        <button
                            key={name}
                            onClick={() => setActiveCategory(name)}
                            className={`flex items-center gap-2 whitespace-nowrap py-3 px-4 font-medium text-sm transition-colors ${
                                activeCategory === name
                                    ? 'border-b-2 border-green-500 text-green-600'
                                    : 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                            }`}
                        >
                            <Icon className="h-5 w-5" />
                            {name}
                        </button>
                    );
                })}
            </div>

            {/* ✅ MODIFIED to slice the data array based on the visible count */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading
                    ? Array(6).fill(0).map((_, i) => <CardSkeleton key={i} />)
                    : activeData.slice(0, visibleCount).map(item => (
                          <InfoCard
                              key={item.id}
                              item={item}
                              onCardClick={onCardClick}
                              onAddToItinerary={onAddToItinerary}
                              itineraryItems={itineraryItems}
                          />
                      ))}
            </div>
            
            {!isLoading && activeData.length === 0 && (
                <p className="mt-4">No {activeCategory.toLowerCase().replace('restaurants', 'restaurants or cafes')} found nearby.</p>
            )}

            {/* ✅ NEW "Load More" button */}
            {canLoadMore && (
                <div className="mt-8 text-center">
                    <button
                        onClick={handleShowMore}
                        disabled={activeInfo.isFetching}
                        className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {activeInfo.isFetching ? 'Loading...' : 'Load More'}
                    </button>
                </div>
            )}
        </section>
    );
};

export default Recommendations;