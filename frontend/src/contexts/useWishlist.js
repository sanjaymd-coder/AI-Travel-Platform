import { useContext } from 'react';
import { WishlistContext } from './wishlistCore';

export const useWishlist = () => {
    const ctx = useContext(WishlistContext);
    if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
    return ctx;
};

export default useWishlist;
