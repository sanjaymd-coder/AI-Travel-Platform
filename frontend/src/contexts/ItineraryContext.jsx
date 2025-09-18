import React, { useEffect, useState } from 'react';
import { WishlistContext } from './wishlistCore';

import ItineraryContext from './itineraryCore';

export const ItineraryProvider = ({ children }) => {
    const [items, setItems] = useState(() => {
        try {
            // migrate from wishlist_v1 if present
            const wishlistRaw = localStorage.getItem('wishlist_v1');
            if (wishlistRaw) {
                const wishlistItems = JSON.parse(wishlistRaw);
                const migrated = wishlistItems.map(i => ({
                    id: i.id,
                    name: i.name,
                    migratedFromWishlist: true,
                    userId: i.userId || null,
                    addedAt: i.addedAt || new Date().toISOString(),
                    // preserve other fields like imageUrl, rating
                    imageUrl: i.imageUrl || null,
                    rating: i.rating || 0,
                    reviews: i.reviews || 0,
                }));
                // Save migrated items under itinerary key and remove wishlist key
                try {
                    localStorage.setItem('itinerary_v1', JSON.stringify(migrated));
                    localStorage.removeItem('wishlist_v1');
                } catch (e) {
                    console.error('Failed to persist migrated itinerary', e);
                }
                return migrated;
            }

            const raw = localStorage.getItem('itinerary_v1');
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            console.error('Failed to parse itinerary from localStorage', e);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('itinerary_v1', JSON.stringify(items));
        } catch (e) {
            console.error('Failed to persist itinerary to localStorage', e);
        }
    }, [items]);

    const add = (place) => {
        setItems(prev => {
            if (prev.find(p => p.id === place.id)) return prev;
            const newItem = { ...place, addedAt: new Date().toISOString() };
            // Insert at the top so newest items appear first
            return [newItem, ...prev];
        });
    };

    const remove = (placeId) => {
        setItems(prev => prev.filter(p => p.id !== placeId));
    };

    const toggle = (place) => {
        setItems(prev => {
            if (prev.find(p => p.id === place.id)) return prev.filter(p => p.id !== place.id);
            return [{ ...place, addedAt: new Date().toISOString() }, ...prev];
        });
    };

    const clear = () => setItems([]);

    return (
        <ItineraryContext.Provider value={{ items, add, remove, toggle, clear }}>
            {children}
        </ItineraryContext.Provider>
    );
};
