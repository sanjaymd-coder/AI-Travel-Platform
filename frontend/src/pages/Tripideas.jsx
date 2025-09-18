import React, { useMemo, useState, useEffect } from 'react';

// --- COMPONENT IMPORTS ---
// Make sure these components exist in the specified path.
// Code for these components is provided below.
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FallbackImage from '../components/FallbackImage';

// --- ICON IMPORTS ---
import { 
    FaClock, FaMapMarkerAlt, FaRupeeSign, FaStar, FaArrowLeft, 
    FaSearch, FaChevronDown 
} from 'react-icons/fa';

// --- HELPER COMPONENTS ---

const StarRating = ({ rating }) => {
    const fullStars = Math.round(rating);
    return (
        <div className="flex items-center text-yellow-400">
            {Array.from({ length: 5 }).map((_, idx) => (
                <FaStar key={idx} className={idx < fullStars ? 'text-yellow-400' : 'text-slate-300'} />
            ))}
        </div>
    );
};

// --- DATA ---
const TRIPS = [
    // --- NORTH INDIA ---
    {
        id: 'ladakh-adventure-7d',
        title: 'High-Altitude Ladakh Adventure — 7D',
        region: 'North',
        location: 'Leh • Nubra Valley • Pangong Lake',
        days: 7,
        priceInr: 59999,
        rating: 4.7,
        reviews: 890,
        tags: ['Adventure', 'Mountains', 'Road Trip'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1597071111465-e897e93feda0?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
            { day: 1, title: 'Arrival in Leh & Acclimatization', activities: [
                { time: '10:00AM', title: 'Arrive in Leh & Rest', description: 'CRUCIAL: Fly into Leh (IXL). Transfer to your hotel and spend the entire day resting to acclimatize to the high altitude (~11,500 ft).', costInr: 0, duration: '8h 0m' },
            ]},
            { day: 2, title: 'Leh Local Sightseeing', activities: [
                { time: '11:00AM', title: 'Leh Palace', description: 'After a restful morning, make a gentle visit to the historic Leh Palace.', costInr: 30, duration: '1h 30m' },
                { time: '4:00PM', title: 'Shanti Stupa at Sunset', description: 'Visit the Shanti Stupa for panoramic views of Leh town and a peaceful sunset.', costInr: 0, duration: '2h 0m' },
            ]},
            { day: 3, title: 'Monasteries & Magnetic Hill', activities: [
                { time: '10:00AM', title: 'Sham Valley Exploration', description: 'Drive to see the Hall of Fame, Gurudwara Pathar Sahib, and the mystical Magnetic Hill.', costInr: 0, duration: '3h 0m' },
                { time: '1:00PM', title: 'Sangam - Confluence of Rivers', description: 'Witness the stunning confluence of the Indus and Zanskar rivers.', costInr: 0, duration: '1h 0m' },
            ]},
            { day: 4, title: 'Nubra Valley via Khardung La', activities: [
                { time: '8:00AM', title: 'Drive over Khardung La Pass', description: 'Embark on a thrilling drive to Nubra Valley over one of the world\'s highest motorable passes, Khardung La.', costInr: 0, duration: '5h 0m' },
                { time: '4:30PM', title: 'Camel Ride in Hunder', description: 'Enjoy a unique ride on a double-humped Bactrian camel across the sand dunes of Hunder.', costInr: 500, duration: '1h 0m' },
            ]},
            { day: 5, title: 'The Magical Pangong Lake', activities: [
                { time: '8:00AM', title: 'Drive to Pangong Tso', description: 'Take the scenic route via the Shyok River to reach the breathtaking Pangong Lake.', costInr: 0, duration: '6h 0m' },
                { time: '3:00PM', title: 'Experience Pangong Lake', description: 'Arrive at the lake and be mesmerized by its changing shades of blue. Spend the afternoon by its shores and stay overnight in a lakeside camp.', costInr: 0, duration: '4h 0m' },
            ]},
            { day: 6, title: 'Return to Leh via Chang La', activities: [
                { time: '9:00AM', title: 'Drive to Leh via Chang La Pass', description: 'After a spectacular sunrise, begin the journey back to Leh over another high-altitude pass, Chang La.', costInr: 0, duration: '6h 0m' },
            ]},
            { day: 7, title: 'Departure', activities: [
                { time: '8:00AM', title: 'Transfer to Airport', description: 'Transfer to Leh airport (IXL) for your flight home.', costInr: 0, duration: '30m' },
            ]},
        ]
    },
    {
        id: 'himachal-majesty-8d',
        title: 'Himalayan Majesty (Himachal) — 8D',
        region: 'North',
        location: 'Shimla • Manali • Dharamshala',
        days: 8,
        priceInr: 45999,
        rating: 4.6,
        reviews: 720,
        tags: ['Mountains', 'Honeymoon', 'Adventure'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1618858658579-7b5c4b0c3f0a?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrive in Shimla', activities: [
                { time: '3:00PM', title: 'Arrive & Stroll on The Mall Road', description: 'Arrive in Shimla and check in. Spend the evening strolling on the famous Mall Road, enjoying the colonial architecture.', costInr: 0, duration: '3h 0m' },
            ]},
             { day: 2, title: 'Shimla & Kufri Exploration', activities: [
                { time: '10:00AM', title: 'Kufri Excursion', description: 'Take a short drive to Kufri for panoramic views and optional activities like horse riding.', costInr: 500, duration: '3h 0m' },
                { time: '3:00PM', title: 'Viceregal Lodge & Jakhoo Temple', description: 'Visit the historic Viceregal Lodge and the Jakhoo Temple with its giant Hanuman statue.', costInr: 100, duration: '3h 0m' },
            ]},
             { day: 3, title: 'Scenic Drive to Manali', activities: [
                { time: '9:00AM', title: 'Drive to Manali', description: 'Embark on a long but beautiful 7-8 hour drive through the Kullu Valley to Manali.', costInr: 0, duration: '8h 0m' },
            ]},
             { day: 4, title: 'Manali Local Sightseeing', activities: [
                { time: '10:00AM', title: 'Hadimba Temple & Old Manali', description: 'Visit the ancient Hadimba Temple, set in a cedar forest, and explore the charming cafes of Old Manali.', costInr: 50, duration: '3h 0m' },
                { time: '3:00PM', title: 'Vashisht Hot Springs', description: 'Visit the Vashisht village, known for its temple and natural hot water springs.', costInr: 0, duration: '2h 0m' },
            ]},
             { day: 5, title: 'Solang Valley Adventure', activities: [
                { time: '10:00AM', title: 'Solang Valley & Rohtang Pass', description: 'Full day trip to Solang Valley for adventure sports. If open (typically May-Oct), drive up to Rohtang Pass for snow.', costInr: 0, duration: '6h 0m' },
            ]},
             { day: 6, title: 'Journey to Dharamshala', activities: [
                { time: '9:00AM', title: 'Drive to Dharamshala', description: 'Drive to Dharamshala/Mcleodganj (approx. 6-7 hours), the home of the Dalai Lama.', costInr: 0, duration: '7h 0m' },
            ]},
             { day: 7, title: 'Mcleodganj Exploration', activities: [
                { time: '10:00AM', title: 'Dalai Lama Temple & Bhagsunag', description: 'Visit the Dalai Lama Temple Complex (Tsuglagkhang) and the nearby Bhagsunag Temple and waterfall.', costInr: 0, duration: '4h 0m' },
                 { time: '3:00PM', title: 'Norbulingka Institute', description: 'Visit Norbulingka Institute to see traditional Tibetan arts and crafts being preserved.', costInr: 100, duration: '2h 0m' },
            ]},
             { day: 8, title: 'Departure', activities: [
                { time: '11:00AM', title: 'Depart from Kangra Airport', description: 'Transfer to Kangra Airport (DHM) for your flight.', costInr: 0, duration: '1h 0m' },
            ]},
        ]
    },
    {
        id: 'spiritual-heartland-6d',
        title: 'Spiritual Heartland — 6D',
        region: 'North',
        location: 'Rishikesh • Varanasi',
        days: 6,
        priceInr: 39999,
        rating: 4.9,
        reviews: 950,
        tags: ['Spiritual', 'Yoga', 'Culture'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1548013459-1a9162cb9893?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrival in Rishikesh', activities: [
                { time: '4:00PM', title: 'Arrive & Evening Aarti', description: 'Arrive in Rishikesh. In the evening, witness the serene Ganga Aarti ceremony at Triveni Ghat.', costInr: 0, duration: '3h 0m' },
            ]},
             { day: 2, title: 'Yoga and Exploration', activities: [
                { time: '7:00AM', title: 'Morning Yoga Session', description: 'Start your day with an energizing yoga or meditation session at a local ashram.', costInr: 500, duration: '1h 30m' },
                { time: '11:00AM', title: 'Laxman Jhula & Ram Jhula', description: 'Walk across the iconic suspension bridges and explore the many temples and ashrams.', costInr: 0, duration: '4h 0m' },
            ]},
             { day: 3, title: 'Fly to Varanasi', activities: [
                { time: '1:00PM', title: 'Fly to Varanasi', description: 'Take a flight from Dehradun (DED) to Varanasi (VNS). Check in and get your first glimpse of the ancient ghats.', costInr: 0, duration: '5h 0m' },
            ]},
             { day: 4, title: 'Varanasi - Sunrise & Sarnath', activities: [
                { time: '5:30AM', title: 'Sunrise Boat Ride on the Ganges', description: 'Experience a magical boat ride at sunrise to see the morning rituals on the ghats.', costInr: 800, duration: '2h 0m' },
                { time: '11:00AM', title: 'Sarnath Excursion', description: 'Visit Sarnath, the historic site where Lord Buddha gave his first sermon after enlightenment.', costInr: 300, duration: '4h 0m' },
            ]},
             { day: 5, title: 'Temples & Grand Evening Aarti', activities: [
                { time: '10:00AM', title: 'Old City & Temple Tour', description: 'Explore the narrow lanes of the old city and visit the Kashi Vishwanath Temple corridor.', costInr: 0, duration: '3h 0m' },
                { time: '6:00PM', title: 'Grand Ganga Aarti at Dashashwamedh', description: 'Witness the spectacular, highly choreographed Ganga Aarti ceremony from a boat on the river.', costInr: 0, duration: '2h 0m' },
            ]},
             { day: 6, title: 'Departure', activities: [
                { time: '11:00AM', title: 'Depart from Varanasi', description: 'Transfer to Varanasi airport (VNS) for your flight.', costInr: 0, duration: '1h 0m' },
            ]},
        ]
    },
    // --- WEST INDIA ---
    {
        id: 'rajasthan-circuit-12d',
        title: 'The Ultimate Rajasthan Circuit — 12D',
        region: 'West',
        location: 'Delhi • Agra • Jaipur • Jodhpur • Udaipur',
        days: 12,
        priceInr: 75999,
        rating: 4.8,
        reviews: 980,
        tags: ['Heritage', 'Desert', 'Palaces', 'Culture'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1519608397810-95ab300c0e25?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrival in Delhi', activities: [ { time: '2:00PM', title: 'Arrive in Delhi & Settle In', description: 'Arrive at DEL airport. Visit Humayun\'s Tomb in the evening.', costInr: 600, duration: '4h 0m' }] },
             { day: 2, title: 'Delhi Sightseeing', activities: [ { time: '9:00AM', title: 'Old & New Delhi Tour', description: 'Visit Jama Masjid, take a rickshaw ride in Chandni Chowk, and see India Gate.', costInr: 300, duration: '7h 0m' }] },
             { day: 3, title: 'Drive to Agra & Taj at Sunset', activities: [ { time: '9:00AM', title: 'Drive to Agra', description: 'Drive to Agra (3-4 hours) and visit the majestic Agra Fort. See the Taj from Mehtab Bagh at sunset.', costInr: 950, duration: '8h 0m' }] },
             { day: 4, title: 'Sunrise at Taj & Drive to Jaipur', activities: [ { time: '6:00AM', title: 'Taj Mahal & Fatehpur Sikri', description: 'Sunrise visit to the Taj Mahal. Later, drive to Jaipur, visiting Fatehpur Sikri en route.', costInr: 1700, duration: '9h 0m' }] },
             { day: 5, title: 'Jaipur, The Pink City', activities: [ { time: '9:00AM', title: 'Amer Fort & City Palace', description: 'Visit the hilltop Amer Fort, followed by the City Palace and Jantar Mantar.', costInr: 1200, duration: '7h 0m' }] },
             { day: 6, title: 'Drive to Jodhpur', activities: [ { time: '9:00AM', title: 'Drive to the Blue City', description: 'Drive to Jodhpur (5-6 hours) and explore the Clock Tower market in the evening.', costInr: 0, duration: '6h 0m' }] },
             { day: 7, title: 'Jodhpur Fort & Palaces', activities: [ { time: '9:30AM', title: 'Mehrangarh Fort', description: 'Visit the magnificent Mehrangarh Fort, which offers stunning views of the blue city, and the nearby Jaswant Thada.', costInr: 700, duration: '4h 0m' }] },
             { day: 8, title: 'Drive to Udaipur via Ranakpur', activities: [ { time: '9:00AM', title: 'Drive to the City of Lakes', description: 'Drive to Udaipur, stopping at the stunning Ranakpur Jain Temple en route.', costInr: 0, duration: '6h 0m' }] },
             { day: 9, title: 'Udaipur City of Lakes', activities: [ { time: '10:00AM', title: 'City Palace & Boat Ride', description: 'Explore the vast City Palace complex on the banks of Lake Pichola and take a scenic boat ride on the lake.', costInr: 800, duration: '5h 0m' }] },
             { day: 10, title: 'Udaipur Exploration', activities: [ { time: '11:00AM', title: 'Saheliyon-ki-Bari', description: 'Visit the beautiful Garden of the Maidens and explore the old city\'s charming lanes and art shops.', costInr: 50, duration: '3h 0m' }] },
             { day: 11, title: 'Fly to Delhi/Mumbai', activities: [ { time: '1:00PM', title: 'Fly from Udaipur', description: 'Take a flight from Udaipur (UDR) to a major hub like Delhi or Mumbai for your connection.', costInr: 0, duration: '4h 0m' }] },
             { day: 12, title: 'Departure', activities: [ { time: '11:00AM', title: 'Depart', description: 'Connect to your flight home from Delhi or Mumbai.', costInr: 0, duration: '0m' }] },
        ]
    },
    {
        id: 'maharashtra-caves-6d',
        title: 'Maharashtra\'s Caves & Metropolis — 6D',
        region: 'West',
        location: 'Mumbai • Aurangabad',
        days: 6,
        priceInr: 42999,
        rating: 4.5,
        reviews: 550,
        tags: ['History', 'Art', 'City Life'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1546551108-5f6c1a7616f2?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrival in Mumbai', activities: [ { time: '2:00PM', title: 'Arrive in Mumbai', description: 'Arrive and check in. Evening stroll along Marine Drive, the "Queen\'s Necklace".', costInr: 0, duration: '3h 0m' }] },
             { day: 2, title: 'Mumbai Exploration', activities: [ { time: '9:00AM', title: 'Gateway of India & Elephanta Caves', description: 'Visit the Gateway of India and take a ferry to the historic Elephanta Caves.', costInr: 500, duration: '5h 0m' }] },
             { day: 3, title: 'Fly to Aurangabad', activities: [ { time: '11:00AM', title: 'Fly to Aurangabad', description: 'Take a short flight to Aurangabad. In the evening, visit Bibi Ka Maqbara, the "Mini Taj".', costInr: 400, duration: '5h 0m' }] },
             { day: 4, title: 'Ajanta Caves Excursion', activities: [ { time: '9:00AM', title: 'Full Day at Ajanta Caves', description: 'Full day trip to the Ajanta Caves (Closed Mondays) to see ancient Buddhist paintings and sculptures.', costInr: 650, duration: '8h 0m' }] },
             { day: 5, title: 'Ellora Caves & Daulatabad Fort', activities: [ { time: '9:30AM', title: 'Ellora Caves & Fort', description: 'Visit the incredible Ellora Caves (Closed Tuesdays), especially the Kailasa Temple, and the formidable Daulatabad Fort.', costInr: 650, duration: '7h 0m' }] },
             { day: 6, title: 'Departure', activities: [ { time: '12:00PM', title: 'Fly from Aurangabad', description: 'Depart from Aurangabad airport (IXU).', costInr: 0, duration: '1h 0m' }] },
        ]
    },
    // --- SOUTH INDIA ---
    {
        id: 'enchanting-kerala-8d',
        title: 'Enchanting Kerala: Backwaters & Hills — 8D',
        region: 'South',
        location: 'Kochi • Munnar • Thekkady • Alleppey',
        days: 8,
        priceInr: 52999,
        rating: 4.9,
        reviews: 1350,
        tags: ['Nature', 'Houseboat', 'Relax'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1517505286690-7c3642f7f395?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrival in Colonial Kochi', activities: [ { time: '3:00PM', title: 'Arrive & Explore Fort Kochi', description: 'Arrive at COK airport and transfer to Fort Kochi. See the Chinese Fishing Nets at sunset.', costInr: 0, duration: '3h 0m' }] },
             { day: 2, title: 'Kochi & Kathakali', activities: [ { time: '10:00AM', title: 'Heritage Walk', description: 'Explore St. Francis Church and the Jewish Synagogue. Witness a Kathakali performance in the evening.', costInr: 600, duration: '6h 0m' }] },
             { day: 3, title: 'Journey to Munnar', activities: [ { time: '9:00AM', title: 'Drive to Munnar', description: 'Take a scenic 4-hour drive into the hills, surrounded by tea plantations.', costInr: 0, duration: '4h 30m' }] },
             { day: 4, title: 'Munnar Tea Plantations', activities: [ { time: '9:30AM', title: 'Eravikulam NP & Tea Museum', description: 'Visit Eravikulam National Park and the Tata Tea Museum.', costInr: 600, duration: '6h 0m' }] },
             { day: 5, title: 'Spices of Thekkady', activities: [ { time: '9:00AM', title: 'Drive to Thekkady', description: 'Drive to Thekkady. Take a boat safari on Periyar Lake and visit a spice plantation.', costInr: 700, duration: '8h 0m' }] },
             { day: 6, title: 'Alleppey Backwater Houseboat', activities: [ { time: '1:00PM', title: 'Board the Kettuvallam', description: 'Board your private houseboat and begin your journey through the serene backwaters. Lunch will be served on board.', costInr: 0, duration: '5h 0m' }] },
             { day: 7, title: 'Morning Cruise & Return', activities: [ { time: '9:30AM', title: 'Disembark and Drive to Kochi', description: 'After a morning cruise and breakfast, disembark and drive back to Kochi.', costInr: 0, duration: '3h 0m' }] },
             { day: 8, title: 'Departure', activities: [ { time: '11:00AM', title: 'Transfer to Airport', description: 'Transfer to Cochin International Airport (COK) for your flight home.', costInr: 0, duration: '1h 30m' }] },
        ]
    },
    {
        id: 'tamil-nadu-temples-9d',
        title: 'Temple Trail of Tamil Nadu — 9D',
        region: 'South',
        location: 'Chennai • Madurai • Thanjavur',
        days: 9,
        priceInr: 62999,
        rating: 4.7,
        reviews: 680,
        tags: ['Pilgrimage', 'History', 'Architecture'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1567332813459-7ab96d867d3a?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrival in Chennai', activities: [ { time: '3:00PM', title: 'Arrive in Chennai', description: 'Arrive and explore the Marina Beach in the evening.', costInr: 0, duration: '3h 0m' }] },
             { day: 2, title: 'Mahabalipuram Excursion', activities: [ { time: '9:00AM', title: 'Shore Temple & Pancha Rathas', description: 'Full day trip to Mahabalipuram to see the magnificent rock-cut temples and monuments.', costInr: 600, duration: '7h 0m' }] },
             { day: 3, title: 'Pondicherry French Quarters', activities: [ { time: '9:00AM', title: 'Drive to Pondicherry', description: 'Drive to the former French colony. Stroll through the charming French Quarter and visit the Aurobindo Ashram.', costInr: 0, duration: '4h 0m' }] },
             { day: 4, title: 'Thanjavur\'s Great Living Temple', activities: [ { time: '9:00AM', title: 'Drive to Thanjavur', description: 'Drive to Thanjavur and visit the magnificent Brihadeeswarar Temple, a UNESCO World Heritage site.', costInr: 50, duration: '6h 0m' }] },
             { day: 5, title: 'Trichy Temple Tour', activities: [ { time: '10:00AM', title: 'Trichy Excursion', description: 'Day trip to Trichy to see the Rockfort Temple and the massive Sri Ranganathaswamy Temple complex.', costInr: 100, duration: '6h 0m' }] },
             { day: 6, title: 'Drive to Madurai', activities: [ { time: '9:00AM', title: 'Journey to Madurai', description: 'Drive to Madurai, one of the oldest continuously inhabited cities in the world.', costInr: 0, duration: '4h 0m' }] },
             { day: 7, title: 'Madurai Meenakshi Temple', activities: [ { time: '9:00AM', title: 'Meenakshi Temple', description: 'Spend the day exploring the incredible Meenakshi Amman Temple complex and the Thirumalai Nayakkar Palace.', costInr: 100, duration: '6h 0m' }] },
             { day: 8, title: 'Kanyakumari - Southernmost Tip', activities: [ { time: '8:00AM', title: 'Day trip to Kanyakumari', description: 'Take a long day trip to the southernmost tip of India to see the Vivekananda Rock Memorial and the confluence of three oceans.', costInr: 0, duration: '9h 0m' }] },
             { day: 9, title: 'Departure', activities: [ { time: '12:00PM', title: 'Depart from Madurai', description: 'Depart from Madurai airport (IXM).', costInr: 0, duration: '1h 0m' }] },
        ]
    },
    // --- EAST & NORTHEAST INDIA ---
    {
        id: 'kolkata-sundarbans-5d',
        title: 'Kolkata & The Wild Sundarbans — 5D',
        region: 'East',
        location: 'Kolkata • Sundarbans National Park',
        days: 5,
        priceInr: 38999,
        rating: 4.4,
        reviews: 410,
        tags: ['Wildlife', 'City Life', 'Nature'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1572015855261-4cb4a6d7e8e1?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrival in Kolkata', activities: [ { time: '3:00PM', title: 'Arrive in the City of Joy', description: 'Arrive and check in. Take a walk around the heritage buildings of Dalhousie Square.', costInr: 0, duration: '3h 0m' }] },
             { day: 2, title: 'Kolkata Heritage Tour', activities: [ { time: '10:00AM', title: 'Victoria Memorial & Howrah Bridge', description: 'Visit the magnificent Victoria Memorial, drive over the Howrah Bridge, and explore the potters\' colony of Kumartuli.', costInr: 500, duration: '6h 0m' }] },
             { day: 3, title: 'Journey to the Sundarbans', activities: [ { time: '8:00AM', title: 'Drive to Godkhali', description: 'Drive to Godkhali (3-4 hours) and then take a boat to your lodge in the Sundarbans mangrove forest.', costInr: 0, duration: '5h 0m' }] },
             { day: 4, title: 'Sundarbans Boat Safari', activities: [ { time: '8:00AM', title: 'Full Day Safari', description: 'Spend the full day on a boat safari, cruising through narrow creeks to spot wildlife like crocodiles, deer, and various birds. Hope for a tiger sighting!', costInr: 0, duration: '8h 0m' }] },
             { day: 5, title: 'Departure', activities: [ { time: '10:00AM', title: 'Return to Kolkata', description: 'After a morning village walk, return by boat and car to Kolkata for your flight.', costInr: 0, duration: '5h 0m' }] },
        ]
    },
    {
        id: 'meghalaya-clouds-6d',
        title: 'Mesmerizing Meghalaya: Abode of Clouds — 6D',
        region: 'East',
        location: 'Shillong • Cherrapunji • Dawki',
        days: 6,
        priceInr: 35999,
        rating: 4.9,
        reviews: 650,
        tags: ['Nature', 'Offbeat', 'Trekking', 'Waterfalls'],
        type: 'Pre-made Itinerary',
        image: 'https://images.unsplash.com/photo-1598961675930-0e6d21d1c000?q=80&w=1200&auto=format&fit=crop',
        itinerary: [
             { day: 1, title: 'Arrive in Shillong', activities: [ { time: '1:00PM', title: 'Drive from Guwahati', description: 'Fly to Guwahati (GAU) and drive 3 hours to Shillong, the "Scotland of the East".', costInr: 0, duration: '4h 0m' }] },
             { day: 2, title: 'Shillong Exploration', activities: [ { time: '10:00AM', title: 'Local Sights', description: 'Visit Ward\'s Lake, Don Bosco Museum, and the lively Police Bazar.', costInr: 300, duration: '5h 0m' }] },
             { day: 3, title: 'Waterfalls of Cherrapunji', activities: [ { time: '9:00AM', title: 'Drive to Cherrapunji', description: 'Drive to one of the wettest places on Earth. Visit Nohkalikai Falls, Seven Sisters Falls, and Mawsmai Cave.', costInr: 100, duration: '7h 0m' }] },
             { day: 4, title: 'The Living Root Bridges', activities: [ { time: '9:00AM', title: 'Trek to Nongriat', description: 'Embark on a memorable trek to the Double Decker Living Root Bridge. Requires good fitness but is a unique experience.', costInr: 0, duration: '6h 0m' }] },
             { day: 5, title: 'Mawlynnong & Dawki', activities: [ { time: '9:30AM', title: 'Cleanest Village & Clear River', description: 'Visit Mawlynnong ("Asia\'s Cleanest Village") and then drive to Dawki for a boat ride on the crystal-clear Umngot River.', costInr: 800, duration: '7h 0m' }] },
             { day: 6, title: 'Departure', activities: [ { time: '9:00AM', title: 'Drive to Guwahati', description: 'Drive back to Guwahati airport (GAU) for your flight.', costInr: 0, duration: '4h 0m' }] },
        ]
    },
    // Adding one more trip for demonstration of 'Organized Trip' type
    {
        id: 'goa-beach-bliss-4d',
        title: 'Goa Beach Bliss — 4D',
        region: 'West',
        location: 'North & South Goa',
        days: 4,
        priceInr: 24999,
        rating: 4.5,
        reviews: 1150,
        tags: ['Beach', 'Party', 'Relax'],
        type: 'Organized Trip', // Note the different type
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop',
        itinerary: [] // Organized trips might not show a pre-made itinerary
    },
];

const REGION_OPTIONS = ['All', 'North', 'South', 'East', 'West'];
const TYPE_OPTIONS = ['All', 'Pre-made Itinerary', 'Organized Trip'];

const formatInr = (value) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

// --- ITINERARY VIEW COMPONENT ---

const ItineraryView = ({ trip, onBack }) => {
    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-slate-50">
            <Navbar />
            
            {/* --- Header with Background Image --- */}
            <header className="relative h-96 md:h-[500px] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                <FallbackImage src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-4">
                    <button onClick={onBack} className="absolute top-24 sm:top-6 left-6 flex items-center text-sm bg-white/20 backdrop-blur-sm text-white py-2 px-4 rounded-full hover:bg-white/30 transition-colors">
                        <FaArrowLeft className="mr-2" />
                        Back to all trips
                    </button>
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-shadow-lg mt-16">{trip.title}</h1>
                    <div className="mt-4 flex items-center text-lg text-slate-200 text-shadow">
                        <FaMapMarkerAlt className="mr-2 text-indigo-300" /> {trip.location}
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
                    {trip.itinerary && trip.itinerary.length > 0 ? (
                        trip.itinerary.map((day, dayIndex) => (
                            <div key={day.day} className={dayIndex > 0 ? "mt-12" : ""}>
                                <h2 className="text-2xl font-bold text-slate-800 flex items-center">
                                    <span className="bg-indigo-600 text-white rounded-full h-8 w-8 text-sm font-semibold flex items-center justify-center mr-3">
                                        {day.day}
                                    </span>
                                    {day.title}
                                </h2>
                                <div className="relative mt-6 pl-8 border-l-2 border-slate-200">
                                    {day.activities.map((activity, actIndex) => (
                                        <div key={actIndex} className="relative mb-8 last:mb-0 flex gap-x-6">
                                            <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-indigo-600 ring-8 ring-white"></div>
                                            <div className="w-24 flex-shrink-0 text-right">
                                                <div className="font-bold text-slate-700">{activity.time}</div>
                                            </div>
                                            <div className="flex-1 bg-slate-50 border border-slate-200/80 rounded-lg p-4">
                                                <h4 className="font-bold text-slate-800 text-lg">{activity.title}</h4>
                                                <p className="text-slate-600 mt-1">{activity.description}</p>
                                                <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500 mt-2">
                                                    {activity.costInr > 0 && (
                                                        <div className="flex items-center">
                                                            <FaRupeeSign className="mr-1" /> {activity.costInr.toLocaleString('en-IN')}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center">
                                                        <FaClock className="mr-1.5" /> {activity.duration}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12">
                             <h3 className="text-xl font-semibold text-slate-800">Details for this Organized Trip</h3>
                            <p className="text-slate-500 mt-2">A detailed itinerary can be provided upon booking this trip. Please contact us for more information!</p>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};


// --- MAIN TRIP IDEAS COMPONENT ---

const TripIdeas = () => {
    const [query, setQuery] = useState('');
    const [region, setRegion] = useState('All');
    const [type, setType] = useState('All');
    const [sortBy, setSortBy] = useState('popularity');
    const [selectedTripId, setSelectedTripId] = useState(null);

    const filteredTrips = useMemo(() => {
        let list = [...TRIPS];
        if (region !== 'All') list = list.filter(t => t.region === region);
        if (type !== 'All') list = list.filter(t => t.type === type);
        if (query.trim()) {
            const q = query.trim().toLowerCase();
            list = list.filter(t =>
                t.title.toLowerCase().includes(q) ||
                t.location.toLowerCase().includes(q) ||
                t.tags.some(tag => tag.toLowerCase().includes(q))
            );
        }
        if (sortBy === 'price_low') list.sort((a, b) => a.priceInr - b.priceInr);
        if (sortBy === 'price_high') list.sort((a, b) => b.priceInr - a.priceInr);
        if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
        if (sortBy === 'popularity') list.sort((a, b) => b.reviews - a.reviews);
        return list;
    }, [query, region, type, sortBy]);

    const selectedTrip = useMemo(() => {
        return TRIPS.find(t => t.id === selectedTripId) || null;
    }, [selectedTripId]);

    if (selectedTrip) {
        return <ItineraryView trip={selectedTrip} onBack={() => setSelectedTripId(null)} />;
    }
    
    return (
        <div className="bg-slate-50 min-h-screen">
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">India Trip Ideas</h1>
                    <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-lg">Discover our curated pre-made itineraries and organized trips across India.</p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm mb-10">
                    <div className="grid gap-4 md:grid-cols-10 items-end">
                        <div className="md:col-span-4">
                            <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-1">Search Destination or Theme</label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <FaSearch className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="search"
                                    type="text"
                                    placeholder="Try 'Rajasthan', 'beach', 'mountains'..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className="w-full rounded-lg border-slate-300 pl-10 focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>
                        </div>
                        <div className="md:col-span-2">
                             <label htmlFor="region" className="block text-sm font-medium text-slate-700 mb-1">Region</label>
                             <div className="relative">
                                <select
                                    id="region"
                                    value={region}
                                    onChange={(e) => setRegion(e.target.value)}
                                    className="w-full appearance-none rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 pr-8"
                                >
                                    {REGION_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                                <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            </div>
                        </div>
                        <div className="md:col-span-2">
                            <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                             <div className="relative">
                                <select
                                    id="type"
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                    className="w-full appearance-none rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 pr-8"
                                >
                                    {TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                                <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            </div>
                        </div>
                         <div className="md:col-span-2">
                            <label htmlFor="sort" className="block text-sm font-medium text-slate-700 mb-1">Sort by</label>
                            <div className="relative">
                                <select
                                    id="sort"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="w-full appearance-none rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 pr-8"
                                >
                                    <option value="popularity">Popularity</option>
                                    <option value="price_low">Price: Low to High</option>
                                    <option value="price_high">Price: High to Low</option>
                                    <option value="rating">Rating</option>
                                </select>
                                <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </div>

                {filteredTrips.length === 0 ? (
                    <div className="text-center py-24">
                        <h3 className="text-xl font-semibold text-slate-800">No Trips Found</h3>
                        <p className="text-slate-500 mt-2">No trips match your current filters. Try adjusting them.</p>
                    </div>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredTrips.map((trip) => (
                            <div key={trip.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                                <div className="relative h-56 overflow-hidden">
                                    <FallbackImage src={trip.image} alt={trip.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                                    <div className="absolute top-4 left-4">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-slate-800 border border-slate-200">{trip.type}</span>
                                    </div>
                                </div>
                                <div className="p-5 flex flex-col flex-grow">
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <FaClock className="text-slate-400" />
                                            <span>{trip.days} days</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <StarRating rating={trip.rating} />
                                            <span className="text-slate-600 font-medium">{trip.rating} <span className="text-slate-400 font-normal">({trip.reviews})</span></span>
                                        </div>
                                    </div>
                                    <h3 className="mt-3 text-lg font-bold text-slate-900 leading-snug line-clamp-2">{trip.title}</h3>
                                    <div className="mt-1 flex items-center text-sm text-slate-600">
                                        <FaMapMarkerAlt className="mr-1.5 text-indigo-500 flex-shrink-0" /> {trip.location}
                                    </div>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {trip.tags.map(tag => (
                                            <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">{tag}</span>
                                        ))}
                                    </div>
                                    
                                    <div className="mt-auto pt-5 flex items-end justify-between">
                                        <div>
                                            <div className="text-sm text-slate-500">Starts from</div>
                                            <div className="text-2xl font-bold text-slate-900">
                                                {formatInr(trip.priceInr)}
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => setSelectedTripId(trip.id)}
                                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        >
                                            {trip.type === 'Organized Trip' ? 'View Details' : 'View Itinerary'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default TripIdeas;