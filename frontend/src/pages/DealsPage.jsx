import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FallbackImage from '../components/FallbackImage';
import { FaPlane, FaBed, FaTrain, FaMapMarkerAlt, FaCalendarAlt, FaUserFriends, FaArrowRight, FaStar, FaSearch, FaCheckCircle, FaCreditCard } from 'react-icons/fa';

// --- DATA FOR FILTERS ---
const hotelFilterData = {
  suggested: [
    { label: 'Last Minute Deals' }, { label: '5 Star', count: 181 }, { label: 'North Goa' }, { label: 'Resorts', count: 324 }, { label: 'Unmarried Couples Allowed', count: 2348 }, { label: 'Homestays' }, { label: 'Villas' }, { label: 'Beachfront' }, { label: 'Spa' }, { label: 'Breakfast Included' },
  ],
  pricePerNight: [
    { label: '₹ 0 - ₹ 2000', count: 789 }, { label: '₹ 2000 - ₹ 4500', count: 826 }, { label: '₹ 4500 - ₹ 7000', count: 268 }, { label: '₹ 7000 - ₹ 10000', count: 161 }, { label: '₹ 10000 - ₹ 13000', count: 90 }, { label: '₹ 13000+', count: 306 },
  ],
  starCategory: [
    { label: '5 Star', count: 181 }, { label: '4 Star', count: 313 }, { label: '3 Star', count: 640 },
  ],
  userRating: [
    { label: 'Excellent: 4.2+', count: 620 }, { label: 'Very Good: 3.5+', count: 1380 }, { label: 'Good: 3+', count: 680 },
  ]
};

const flightFilterData = {
  stops: ['Non-stop', '1 Stop', '2+ Stops'],
  airlines: ['Emirates', 'Delta', 'Qatar Airways', 'Vistara', 'Lufthansa']
};

// --- ENHANCED & UPDATED PLACEHOLDER DATA WITH VALID IMAGES ---
const searchResults = [
  { 
    type: 'flight', 
    airline: 'Vistara', 
    from: 'DEL', 
    to: 'BOM', 
    departTime: '08:30', 
    arriveTime: '10:45', 
    duration: '2h 15m', 
    price: 5800, 
    stops: 'Non-stop', 
    logo: 'https://logolook.net/wp-content/uploads/2023/03/Vistara-Logo.png' 
  },
  { 
    type: 'flight', 
    airline: 'Emirates', 
    from: 'BOM', 
    to: 'DXB', 
    departTime: '10:00', 
    arriveTime: '12:30', 
    duration: '4h 0m', 
    price: 18500, 
    stops: 'Non-stop', 
    logo: 'https://logolook.net/wp-content/uploads/2021/11/Emirates-Logo.png' 
  },
  {
    type: 'hotel',
    name: 'The Oberoi Amarvilas, Agra',
    location: 'Agra, Uttar Pradesh',
    category: 'Luxury Hotel',
    rating: 5,
    reviews: { count: 1240, score: 4.8 },
    images: [
      'https://cf.bstatic.com/xdata/images/hotel/max500/93480736.jpg?k=3922c9180f7978889feb953b555bde4b1ccd3260aee8114eb674e9f7c0b36099&o=https://images.unsplash.com/photo-1587957342411-8c78156a6423?q=80&w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=200',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=200',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=200',
    ],
    amenities: ['Pool', 'Spa', 'Free WiFi'],
    features: ['Uninterrupted views of the Taj Mahal', 'Free Cancellation', 'Breakfast Included'],
    description: 'Experience the epitome of luxury with breathtaking views and impeccable service...',
    price: { original: 35000, current: 28500, taxes: 4500 },
    
  },
  {
    type: 'hotel',
    name: 'Taj Lake Palace, Udaipur',
    location: 'Udaipur, Rajasthan',
    category: 'Palace Hotel',
    rating: 5,
    reviews: { count: 980, score: 4.9 },
    images: [
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/713031969.jpg?k=35bce585ebe5cff87dca1db2ec83ad536e258322179ecb3311551734bde042f3&o=q=80&w=800',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=200',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=200',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=200',
    ],
    amenities: ['Butler Service', 'Heritage Walks'],
    features: ['Located in the middle of Lake Pichola', 'Couple Friendly', 'Breakfast Included'],
    offer: 'Includes a complimentary sunset boat ride for stays of 2+ nights.',
    description: 'A floating vision in marble, this heritage hotel offers a truly unique experience...',
    price: { original: 52000, current: 45800, taxes: 7200 },
    bankOffer: null
  }
];

// --- Reusable Checkbox Component ---
const FilterCheckbox = ({ label, count }) => (
    <label className="flex items-center justify-between text-gray-700 cursor-pointer">
        <div className="flex items-center">
            <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-coral-600 focus:ring-coral-500" />
            <span className="ml-3 text-sm">{label}</span>
        </div>
        {count && <span className="text-sm text-gray-500">({count})</span>}
    </label>
);

// --- ENHANCED FILTER SIDEBAR COMPONENT ---
const FilterSidebar = ({ activeTab }) => {
  const [showAllSuggestions, setShowAllSuggestions] = useState(false);

  const renderHotelFilters = () => (
    <>
      <div className="relative mb-4">
        <input type="text" placeholder="Search for locality / hotel name" className="w-full p-2 pl-10 border rounded-lg focus:ring-coral-500 focus:border-coral-500" />
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>
      <div className="border-b pb-4 mb-4">
        <h4 className="font-bold text-gray-800 mb-3">Suggested For You</h4>
        <div className="space-y-3">
          {(showAllSuggestions ? hotelFilterData.suggested : hotelFilterData.suggested.slice(0, 5)).map(item => (
            <FilterCheckbox key={item.label} label={item.label} count={item.count} />
          ))}
        </div>
        <button onClick={() => setShowAllSuggestions(!showAllSuggestions)} className="text-sm font-semibold text-blue-600 mt-3">
          {showAllSuggestions ? 'Show Less' : `Show ${hotelFilterData.suggested.length - 5} More`}
        </button>
      </div>
      <div className="border-b pb-4 mb-4">
        <h4 className="font-bold text-gray-800 mb-3">Price per night</h4>
        <div className="space-y-3">
          {hotelFilterData.pricePerNight.map(item => (
            <FilterCheckbox key={item.label} label={item.label} count={item.count} />
          ))}
        </div>
      </div>
      <div className="border-b pb-4 mb-4">
        <h4 className="font-bold text-gray-800 mb-3">Star Category</h4>
        <div className="space-y-3">
          {hotelFilterData.starCategory.map(item => (
            <FilterCheckbox key={item.label} label={item.label} count={item.count} />
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-gray-800 mb-3">User Rating</h4>
        <div className="space-y-3">
          {hotelFilterData.userRating.map(item => (
            <FilterCheckbox key={item.label} label={item.label} count={item.count} />
          ))}
        </div>
      </div>
    </>
  );

  const renderFlightFilters = () => (
    <>
      <div className="border-b pb-4 mb-4">
        <h4 className="font-bold text-gray-800 mb-3">Stops</h4>
        <div className="space-y-3">
          {flightFilterData.stops.map(stop => ( <FilterCheckbox key={stop} label={stop} /> ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold text-gray-800 mb-3">Airlines</h4>
        <div className="space-y-3">
          {flightFilterData.airlines.map(airline => ( <FilterCheckbox key={airline} label={airline} /> ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="md:sticky md:top-24 bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Filters</h3>
      {activeTab === 'hotels' ? renderHotelFilters() : renderFlightFilters()}
    </div>
  );
};

function DealsPage() {
  const [activeTab, setActiveTab] = useState('hotels');

  const FlightResultCard = ({ data }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row items-center gap-4 p-4 hover:shadow-2xl transition-shadow duration-300">
  <FallbackImage src={data.logo} alt={`${data.airline} logo`} className="w-24 h-16 object-contain" query={data.airline} />
        <div className="flex-grow text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4">
                <div><p className="text-2xl font-bold text-gray-800">{data.departTime}</p><p className="text-sm font-medium text-gray-500">{data.from}</p></div>
                <div className="flex-col items-center hidden sm:flex"><p className="text-xs text-gray-400">{data.duration}</p><FaArrowRight className="text-gray-400 my-1" /><p className="text-xs text-gray-400">{data.stops}</p></div>
                <div><p className="text-2xl font-bold text-gray-800">{data.arriveTime}</p><p className="text-sm font-medium text-gray-500">{data.to}</p></div>
            </div>
        </div>
        <div className="text-center md:text-right border-t-2 md:border-t-0 md:border-l-2 border-gray-100 pt-4 md:pt-0 md:pl-4 mt-4 md:mt-0">
            <p className="text-3xl font-black text-gray-900">₹{data.price.toLocaleString('en-IN')}</p>
            <p className="text-xs text-gray-500">per person</p>
            <button className="mt-2 w-full md:w-auto bg-coral text-white font-bold py-2 px-6 rounded-lg hover:bg-coral/90 transition-colors">Book Now</button>
        </div>
    </div>
  );
  
  const HotelResultCard = ({ data }) => {
    const scoreColor = data.reviews.score >= 4.5 ? 'bg-green-600' : data.reviews.score >= 4.0 ? 'bg-green-500' : 'bg-yellow-500';

    return (
      <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col md:flex-row border border-gray-200">
        <div className="w-full md:w-1/3 p-3">
          <FallbackImage src={data.images[0]} alt={data.name} className="w-full h-48 object-cover rounded-lg" query={data.name || data.location} />
          <div className="grid grid-cols-4 gap-2 mt-2">
            {data.images.slice(1, 4).map((img, index) => (
              <img key={index} src={img} className="h-14 w-full object-cover rounded-md" alt={`${data.name} thumbnail ${index + 1}`} />
            ))}
            <div className="relative">
              <FallbackImage src={data.images[3]} className="h-14 w-full object-cover rounded-md brightness-50" alt={`${data.name} thumbnail 4`} query={data.name || data.location} />
              <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm cursor-pointer">VIEW ALL</div>
            </div>
          </div>
        </div>
        <div className="flex-grow flex p-4">
          <div className="flex-grow pr-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="border rounded px-2 py-0.5 text-sm">{data.rating} <FaStar className="inline-block text-yellow-400 -mt-1" /></span>
                <span className="text-sm text-gray-600">{data.category}</span>
              </div>
              <div className="text-right">
                <span className={`text-white text-sm font-bold px-2 py-1 rounded-md ${scoreColor}`}>{data.reviews.score}/5</span>
                <p className="text-xs text-gray-500 mt-1">{data.reviews.count} Ratings</p>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mt-2">{data.name}</h3>
            <p className="text-sm font-semibold text-blue-600">{data.location}</p>
            <div className="flex flex-wrap gap-2 my-3">
              {data.amenities.map(item => <span key={item} className="bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full">{item}</span>)}
              <span className="text-blue-700 text-xs font-semibold px-2 py-1 cursor-pointer">& more</span>
            </div>
            <div className="space-y-2 text-sm text-gray-800 my-4">
              {data.features.map(item => <p key={item}><FaCheckCircle className="inline-block text-green-500 mr-2" />{item}</p>)}
            </div>
            {data.offer && <p className="text-xs bg-green-50 text-green-700 p-2 rounded-md">{data.offer}</p>}
            <p className="text-xs text-gray-600 mt-2">{data.description} <a href="#" className="text-blue-600 font-semibold">Read more</a></p>
          </div>
          <div className="w-48 text-right flex flex-col justify-between border-l pl-4">
            <div>
              {data.bankOffer && (
                <div className="border border-dashed border-gray-400 rounded-lg p-2 text-xs text-gray-700 mb-3 text-center">
                  <p className="font-bold flex items-center justify-center"><FaCreditCard className="mr-1" /> Bank offer</p>
                  <p>Pay using {data.bankOffer.bank} Card to avail the offer.</p>
                </div>
              )}
            </div>
            <div className="mt-auto">
              {data.price.original && <p className="text-gray-500 line-through">₹{data.price.original.toLocaleString('en-IN')}</p>}
              <p className="text-3xl font-black text-gray-900">₹{data.price.current.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-500">+ ₹{data.price.taxes.toLocaleString('en-IN')} taxes & fees</p>
              <p className="text-xs text-gray-500">per night</p>
              <a href="#" className="text-sm font-bold text-red-500 mt-2 block">Login now & save more</a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex border-b">
            {[{ key: 'flights', icon: FaPlane, label: 'Flights' }, { key: 'hotels', icon: FaBed, label: 'Hotels' }, { key: 'trains', icon: FaTrain, label: 'Trains' }].map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex items-center gap-2 px-4 py-3 font-semibold transition-colors ${activeTab === tab.key ? 'text-coral border-b-2 border-coral' : 'text-gray-500'}`}>
                <tab.icon /> {tab.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              <div><label className="flex items-center text-gray-600"><FaMapMarkerAlt className="mr-2 text-gray-400"/>From</label><input type="text" placeholder="Delhi (DEL)" className="w-full mt-1 p-2 border rounded-lg" /></div>
              <div><label className="flex items-center text-gray-600"><FaMapMarkerAlt className="mr-2 text-gray-400"/>To</label><input type="text" placeholder="Mumbai (BOM)" className="w-full mt-1 p-2 border rounded-lg" /></div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              <div><label className="flex items-center text-gray-600"><FaCalendarAlt className="mr-2 text-gray-400"/>Departure</label><input type="date" className="w-full mt-1 p-2 border rounded-lg" /></div>
              <div><label className="flex items-center text-gray-600"><FaCalendarAlt className="mr-2 text-gray-400"/>Return</label><input type="date" className="w-full mt-1 p-2 border rounded-lg" /></div>
            </div>
            <div><label className="flex items-center text-gray-600"><FaUserFriends className="mr-2 text-gray-400"/>Travelers</label><input type="number" placeholder="2" className="w-full mt-1 p-2 border rounded-lg" /></div>
          </div>
          <div className="mt-6 text-center">
            <button className="bg-coral text-white font-bold py-3 px-12 rounded-lg text-lg hover:bg-coral/90 transition-colors">Search</button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <FilterSidebar activeTab={activeTab} />
          </div>
          <div className="md:col-span-3 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Showing Results for {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
            {searchResults
              .filter(item => activeTab.includes(item.type))
              .map((result, index) => (
                result.type === 'flight' ? <FlightResultCard key={index} data={result} /> : <HotelResultCard key={index} data={result} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default DealsPage;