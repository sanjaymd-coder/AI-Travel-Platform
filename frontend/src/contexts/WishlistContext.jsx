import React, { useEffect, useState } from 'react';
import { WishlistContext } from './wishlistCore';

const STORAGE_KEY = 'wishlist_v1';

export const WishlistProvider = ({ children }) => {
    const [items, setItems] = useState(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (err) {
            console.error('Failed to read wishlist from localStorage', err);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (err) {
            console.error('Failed to write wishlist to localStorage', err);
        }
    }, [items]);

    const add = (place) => {
        try {
            setItems(prev => {
                if (prev.some(p => p.id === place.id)) return prev;
                const entry = {
                    id: place.id,
                    name: place.name,
                    imageUrl: place.imageUrl || null,
                    location: place.location || null,
                    addedAt: new Date().toISOString(),
                    ...place
                };
                return [entry, ...prev];
            });
            return true;
        } catch (err) {
            console.error('Wishlist add error', err);
            return false;
        }
    };

    const remove = (id) => {
        try {
            setItems(prev => prev.filter(p => p.id !== id));
            return true;
        } catch (err) {
            console.error('Wishlist remove error', err);
            return false;
        }
    };

    const toggle = (place) => {
        if (items.some(p => p.id === place.id)) return remove(place.id);
        return add(place);
    };

    const clear = () => setItems([]);

    return (
        <WishlistContext.Provider value={{ items, add, remove, toggle, clear }}>
            {children}
        </WishlistContext.Provider>
    );
};

export default WishlistProvider;
 