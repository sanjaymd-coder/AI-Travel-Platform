import { useContext } from 'react';
import ItineraryContext from './itineraryCore';

export const useItinerary = () => {
    const ctx = useContext(ItineraryContext);
    if (!ctx) throw new Error('useItinerary must be used within ItineraryProvider');
    return ctx;
};

export default useItinerary;
