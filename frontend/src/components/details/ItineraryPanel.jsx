import React, { useRef, useEffect, useState } from 'react';
import FallbackImage from '../FallbackImage';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { useItinerary } from '../../contexts/useItinerary';
import { TrashIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

const ItineraryPanel = ({ className }) => {
    const { items, remove, clear } = useItinerary();
    const navigate = useNavigate();
    const panelRef = useRef(null);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const prevCountRef = useRef(items.length);

    // Show a brief confirmation when a new item arrives (2s)
    useEffect(() => {
        if (items.length > prevCountRef.current) {
            setShowConfirmation(true);
            const t = setTimeout(() => setShowConfirmation(false), 2000);
            return () => clearTimeout(t);
        }
        prevCountRef.current = items.length;
    }, [items.length]);

    // expose a global anchor for incoming animations to target
    useEffect(() => {
        const node = panelRef.current;
        if (node) window.__ITINERARY_PANEL_ANCHOR = node;
        return () => { if (window.__ITINERARY_PANEL_ANCHOR === node) delete window.__ITINERARY_PANEL_ANCHOR; }
    }, []);

    const handlePlanTripClick = () => {
        navigate('/plan-my-trip');
    };

    return (
        <Motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={className || ''}
        >
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">Itinerary</h3>
                {items.length > 0 && (
                    <button
                        onClick={() => clear()}
                        className="px-3 py-1 rounded-lg bg-red-100 text-red-600 font-semibold shadow hover:bg-red-200 transition-colors"
                    >
                        Clear
                    </button>
                )}
            </div>
            <div className="relative">
                <AnimatePresence>
                    {showConfirmation && (
                        <Motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute -top-8 left-0">
                            <div className="bg-green-600 text-white text-xs px-4 py-2 rounded-xl shadow-lg">Added to Itinerary</div>
                        </Motion.div>
                    )}
                </AnimatePresence>

                {items.length === 0 ? (
                    <p className="text-base text-gray-500 text-center py-8">No items in your itinerary yet.</p>
                ) : (
                    <ul className="space-y-6">
                        {items.map(item => (
                            <Motion.li
                                key={item.id}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                className="bg-white rounded-xl shadow flex flex-row items-center p-4 gap-4 border border-gray-200 relative"
                            >
                                {item.imageUrl && (
                                    <FallbackImage src={item.imageUrl} alt={item.name} className="w-20 h-24 object-cover rounded-lg border border-gray-100" query={item.name} />
                                )}
                                <div className="flex-1 min-w-0">
                                    <div className="font-bold text-lg text-gray-900 truncate">{item.name}</div>
                                    {item.subtitle && (
                                        <div className="text-sm text-gray-600 truncate">{item.subtitle}</div>
                                    )}
                                    <div className="text-xs text-gray-500 mt-1">{item.rating} • {item.reviews?.toLocaleString?.() || 0} reviews</div>
                                </div>
                                <button
                                    onClick={() => remove(item.id)}
                                    className="absolute top-3 right-3 p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 shadow transition-colors"
                                    title="Remove from itinerary"
                                >
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </Motion.li>
                        ))}
                    </ul>
                )}
            </div>
            {items.length > 0 && (
                <div className="mt-8">
                    <button
                        onClick={handlePlanTripClick}
                        className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:from-green-500 hover:to-green-700 transition-all duration-300 text-lg tracking-wide"
                    >
                        Plan Trip
                    </button>
                </div>
            )}
    </Motion.div>
    );
};

export default ItineraryPanel;
