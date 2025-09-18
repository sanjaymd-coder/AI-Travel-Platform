import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useWishlist } from '../contexts/useWishlist';
import { useItinerary } from '../contexts/useItinerary';

const WishlistModal = ({ isOpen, onClose }) => {
    const { items, remove } = useWishlist();
    const { add } = useItinerary();

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-60 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40" onClick={onClose} />
                    <div className="relative bg-white dark:bg-gray-800 rounded-xl w-11/12 max-w-3xl h-[80vh] overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 z-50 transition-transform duration-200 transform translate-y-0">
                        <div className="p-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
                            <h3 className="text-lg font-semibold">Your Wishlist</h3>
                            <button onClick={onClose} aria-label="Close wishlist" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><XMarkIcon className="h-5 w-5" /></button>
                        </div>
                        <div className="h-full overflow-y-auto p-4 space-y-4">
                            {items.length === 0 ? (
                                <div className="text-center text-gray-500">No items in wishlist.</div>
                            ) : items.map(item => (
                                <div key={item.id} className="flex items-center gap-4 p-2 rounded-md bg-white/50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-700">
                                    <FallbackImage src={item.imageUrl || ''} alt={item.name} className="h-20 w-20 rounded-md object-cover flex-shrink-0" query={item.name} />
                                    <div className="flex-1">
                                        <div className="font-semibold">{item.name}</div>
                                        <div className="text-sm text-gray-500">{item.location || ''}</div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button onClick={() => { add(item); remove(item.id); }} className="px-3 py-1 bg-green-500 text-white rounded text-sm">Add to Itinerary</button>
                                        <button onClick={() => remove(item.id)} className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm">Remove</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default WishlistModal;
