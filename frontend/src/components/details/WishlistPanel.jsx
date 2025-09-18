import React from 'react';
import { useWishlist } from '../../contexts/wishlistCore';
import { TrashIcon } from '@heroicons/react/24/outline';

const WishlistPanel = ({ className }) => {
    const { items, remove, clear } = useWishlist();

    return (
        <aside className={`p-4 bg-white dark:bg-slate-800 rounded-lg shadow ${className || ''}`}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Wishlist</h3>
                {items.length > 0 && (
                    <button onClick={() => clear()} className="text-sm text-red-500">Clear</button>
                )}
            </div>

            {items.length === 0 ? (
                <p className="text-sm text-gray-500">No items saved yet.</p>
            ) : (
                <ul className="space-y-3">
                    {items.map(item => (
                        <li key={item.id} className="flex items-center justify-between">
                            <div>
                                <div className="font-medium">{item.name}</div>
                                <div className="text-xs text-gray-500">{item.rating} • {item.reviews?.toLocaleString?.() || 0} reviews</div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => remove(item.id)} className="p-2 rounded bg-red-50 text-red-500 hover:bg-red-100">
                                    <TrashIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </aside>
    );
};

export default WishlistPanel;
