import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';
import { useTranslation } from 'react-i18next';
import Typewriter from 'typewriter-effect';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Helper components for icons (Original)
const SearchIcon = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const HotelIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.993.883L4 8v9a1 1 0 001 1h10a1 1 0 001-1V8l-.007-.117A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm-2 5V6a2 2 0 114 0v1H8zm5 2H7v7h6V9z"></path>
  </svg>
);
const ThingsToDoIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM2 10a8 8 0 1116 0 8 8 0 01-16 0zm5-2a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm1 5a1 1 0 100-2h4a1 1 0 100 2H8z" clipRule="evenodd"></path>
  </svg>
);
const RestaurantIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"></path>
  </svg>
);
const FlightIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
  </svg>
);
const HolidayHomeIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
  </svg>
);
const StarIcon = () => (
  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
  </svg>
);

// Helper components for icons (New Arrow Icons)
const LeftArrowIcon = () => (
  <svg className="w-6 h-6 text-gray-700 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);
const RightArrowIcon = () => (
  <svg className="w-6 h-6 text-gray-700 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);


// Reusable components (Original)
const DestinationCard = ({ image, name, rating, t }) => (
  <motion.div
    className="relative flex-shrink-0 w-60 h-80 rounded-xl overflow-hidden group shadow-lg snap-start"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    role="article"
    aria-label={`Destination card for ${name}`}
  >
    <img
      src={image}
      alt={`Explore ${name}`}
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 text-sm">
      <StarIcon />
      <span className="text-white font-semibold">{rating}</span>
    </div>
    <h3 className="absolute bottom-4 left-4 text-white text-xl font-bold">{name}</h3>
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <Link
        to={`/details/${encodeURIComponent(name)}`}
        className="px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-400"
        aria-label={`Explore ${name}`}
      >
        {t('common.explore')}
      </Link>
    </div>
  </motion.div>
);
const ActivityCard = ({ image, title, description, location, t }) => (
  <motion.div
    className="relative flex-shrink-0 w-80 h-96 rounded-xl overflow-hidden group shadow-lg snap-start"
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    role="article"
    aria-label={`Activity card for ${title}`}
  >
    <img
      src={image}
      alt={title}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
    <div className="absolute bottom-4 left-4 right-4">
      <h3 className="text-white text-lg font-bold">{title}</h3>
      <p className="text-gray-200 text-sm">{description}</p>
      <p className="text-gray-300 text-xs mt-1">{location}</p>
    </div>
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <Link
        to={`/activities/${encodeURIComponent(title)}`}
        className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
        aria-label={`Learn more about ${title}`}
      >
        {t('common.learnMore')}
      </Link>
    </div>
  </motion.div>
);

// =================================================================================
// START: New HorizontalCarousel Component
// =================================================================================
const HorizontalCarousel = ({ items, renderCard }) => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkForScrollability = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
      const isScrollable = el.scrollWidth > el.clientWidth;
      setCanScrollLeft(isScrollable && el.scrollLeft > 0);
      setCanScrollRight(isScrollable && el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
    }
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      checkForScrollability();
      el.addEventListener('scroll', checkForScrollability);
      // Check on resize using ResizeObserver for better performance
      const resizeObserver = new ResizeObserver(checkForScrollability);
      resizeObserver.observe(el);

      return () => {
        el.removeEventListener('scroll', checkForScrollability);
        resizeObserver.unobserve(el);
      };
    }
  }, [items, checkForScrollability]);

  const scroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = el.clientWidth * 0.8;
      el.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative group">
      {/* Hide scrollbar with inline style and a style tag for Webkit browsers */}
      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
      
      {/* Left Arrow */}
      <motion.button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/70 dark:bg-gray-800/70 rounded-full shadow-lg backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 disabled:opacity-0 disabled:cursor-not-allowed transition-opacity duration-300"
        aria-label="Scroll left"
        disabled={!canScrollLeft}
        initial={{ opacity: 0 }}
        animate={{ opacity: canScrollLeft ? 1 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <LeftArrowIcon />
      </motion.button>
      
      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="flex space-x-6 overflow-x-auto pb-4 -mx-4 px-4 touch-pan-x snap-x snap-mandatory scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: 'none', '-ms-overflow-style': 'none' }}
      >
        {items.map((item, index) => renderCard(item, index))}
      </div>
      
      {/* Right Arrow */}
      <motion.button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/70 dark:bg-gray-800/70 rounded-full shadow-lg backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 disabled:opacity-0 disabled:cursor-not-allowed transition-opacity duration-300"
        aria-label="Scroll right"
        disabled={!canScrollRight}
        initial={{ opacity: 0 }}
        animate={{ opacity: canScrollRight ? 1 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <RightArrowIcon />
      </motion.button>
    </div>
  );
};
// =================================================================================
// END: New HorizontalCarousel Component
// =================================================================================


// SearchBar with Google Places Autocomplete
const SearchBar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [autocomplete, setAutocomplete] = useState(null);
  const [query, setQuery] = useState('');

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ['places'],
  });

  const onLoad = (autoC) => setAutocomplete(autoC);

  const onPlaceChanged = () => {
    if (autocomplete) {
      const place = autocomplete.getPlace();
      if (place && place.formatted_address) {
        const placeName = place.formatted_address.split(',')[0];
        setQuery(placeName);
        navigate(`/details/${encodeURIComponent(placeName)}`);
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/details/${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="mt-8 w-full max-w-2xl mx-auto bg-gray-800/60 backdrop-blur-sm rounded-full p-2 shadow-lg">
      {isLoaded ? (
        <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
          <div className="flex items-center">
            <div className="pl-4 pr-2">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('navbar.searchPlaceholder')}
              className="w-full bg-transparent text-white placeholder-gray-300 focus:outline-none focus:ring-0"
              aria-label="Search destinations"
            />
            <button
              onClick={() => query.trim() && navigate(`/details/${encodeURIComponent(query)}`)}
              className="ml-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-400"
              aria-label="Search"
            >
              {t('common.search')}
            </button>
          </div>
        </Autocomplete>
      ) : (
        <div className="flex items-center animate-pulse">
          <div className="pl-4 pr-2">
            <SearchIcon />
          </div>
          <div className="w-full h-10 bg-gray-700/50 rounded"></div>
        </div>
      )}
    </div>
  );
};

// Newsletter Subscription Section
const NewsletterSection = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setStatus('Thank you for subscribing!');
      setEmail('');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-green-500 to-blue-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight">{t('home.stayInspired')}</h2>
        <p className="mt-2 text-lg">{t('home.newsletterDescription')}</p>
        <div className="mt-6 max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('home.enterEmail')}
              className="w-full px-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Email for newsletter"
            />
            <button
              onClick={handleSubscribe}
              className="px-6 py-3 bg-white text-green-500 font-bold rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Subscribe to newsletter"
            >
              {t('home.subscribe')}
            </button>
          </div>
          {status && <p className="mt-2 text-sm">{status}</p>}
        </div>
      </div>
    </section>
  );
};

function Home() {
  const { t } = useTranslation();
  
  // Data for Hero Section
  const images = [
    'https://images.pexels.com/photos/346529/pexels-photo-346529.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/747964/pexels-photo-747964.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=1920',
  ];

  // Data for "Weekend Getaway" Section
  const weekendGetaways = [
    { name: 'Mysuru (Mysore)', image: 'https://images.pexels.com/photos/1899604/pexels-photo-1899604.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.5' },
    { name: 'Madikeri', image: 'https://images.pexels.com/photos/753639/pexels-photo-753639.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.2' },
    { name: 'Ooty', image: 'https://images.pexels.com/photos/1721002/pexels-photo-1721002.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.7' },
    { name: 'Chennai', image: 'https://images.pexels.com/photos/315937/pexels-photo-315937.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.0' },
    { name: 'Hampi', image: 'https://images.pexels.com/photos/2132076/pexels-photo-2132076.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.8' },
    { name: 'Pondicherry', image: 'https://images.pexels.com/photos/1683492/pexels-photo-1683492.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.6' },
    { name: 'Goa', image: 'https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.9' },
  ];

  // Data for "Iconic Global Destinations" Section
  const globalDestinations = [
    { name: 'Rome, Italy', image: 'https://images.pexels.com/photos/267977/pexels-photo-267977.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.9' },
    { name: 'Paris, France', image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.8' },
    { name: 'Las Vegas, NV', image: 'https://images.pexels.com/photos/415999/pexels-photo-415999.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.4' },
    { name: 'Reykjavik, Iceland', image: 'https://images.pexels.com/photos/1491729/pexels-photo-1491729.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.6' },
    { name: 'Tokyo, Japan', image: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.9' },
    { name: 'New York, USA', image: 'https://images.pexels.com/photos/2224732/pexels-photo-2224732.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.7' },
    { name: 'Sydney, Australia', image: 'https://images.pexels.com/photos/1878346/pexels-photo-1878346.jpeg?auto=compress&cs=tinysrgb&w=800', rating: '4.8' },
  ];

  // Data for "Featured Activities" Section
  const featuredActivities = [
    {
      title: 'Wine Tasting in Tuscany',
      description: 'Experience the flavors of Italy with a guided wine tour through the rolling hills of Tuscany.',
      location: 'Tuscany, Italy',
      image: 'https://images.pexels.com/photos/1273713/pexels-photo-1273713.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Hiking in the Himalayas',
      description: 'Embark on a thrilling trek through the majestic Himalayan mountains.',
      location: 'Himalayas, India',
      image: 'https://images.pexels.com/photos/1309584/pexels-photo-1309584.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Northern Lights Tour',
      description: 'Witness the spectacular aurora borealis in the pristine landscapes of Iceland.',
      location: 'Reykjavik, Iceland',
      image: 'https://images.pexels.com/photos/1936954/pexels-photo-1936954.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Scuba Diving in the Great Barrier Reef',
      description: 'Explore the vibrant underwater world of the world\'s largest coral reef system.',
      location: 'Queensland, Australia',
      image: 'https://images.pexels.com/photos/2444852/pexels-photo-2444852.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  // Data for "Travel Tips" Section
  const travelTips = [
    {
      title: 'Pack Light, Travel Smart',
      description: 'Learn how to pack efficiently to make your travels hassle-free.',
      link: '/tips/pack-light',
    },
    {
      title: 'Stay Safe Abroad',
      description: 'Essential safety tips for international travelers.',
      link: '/tips/stay-safe',
    },
    {
      title: 'Budget Travel Hacks',
      description: 'Discover ways to save money while exploring the world.',
      link: '/tips/budget-travel',
    },
  ];

  const companyLogos = ['slack', 'framer', 'netflix', 'google', 'linkedin', 'instagram', 'facebook'];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Hero image slideshow
  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-gray-900 overflow-x-hidden font-inter">
      <Navbar />

      {/* Hero Section with Slideshow */}
      <section className="relative h-screen w-screen flex items-center justify-center">
        <motion.div
          className="absolute inset-0"
          key={images[currentImageIndex]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <img
            src={images[currentImageIndex]}
            alt="Destination background"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/40" />
        <motion.div
          className="relative z-10 w-full max-w-5xl text-center text-white px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight" style={{ minHeight: '150px' }}>
            <Typewriter
              options={{
                strings: [
                  t('home.title'),
                  'Explore Breathtaking Destinations',
                  'Find Your Perfect Getaway',
                  'Create Unforgettable Memories',
                ],
                autoStart: true,
                loop: true,
                delay:100,
                deleteSpeed: 75,
              }}
            />
          </h1>
          <p className="mt-4 text-lg sm:text-xl max-w-2xl mx-auto">{t('home.subtitle')}</p>
          <SearchBar />
          <div className="mt-6 flex items-center justify-center flex-wrap gap-3">
            <button className="flex items-center bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-400" aria-label="Search All">
              <SearchIcon /> <span className="ml-1">Search All</span>
            </button>
            <button className="flex items-center bg-gray-800/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-700/80 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Hotels">
              <HotelIcon /> Hotels
            </button>
            <button className="flex items-center bg-gray-800/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-700/80 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Things to Do">
              <ThingsToDoIcon /> Things to Do
            </button>
            <button className="flex items-center bg-gray-800/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-700/80 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Restaurants">
              <RestaurantIcon /> Restaurants
            </button>
            <button className="flex items-center bg-gray-800/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-700/80 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Flights">
              <FlightIcon /> Flights
            </button>
            <button className="flex items-center bg-gray-800/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-700/80 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500" aria-label="Holiday Homes">
              <HolidayHomeIcon /> Holiday Homes
            </button>
          </div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <style>{`
          .marquee-inner { animation: marqueeScroll linear infinite; }
          @keyframes marqueeScroll { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        `}</style>
        <div className="overflow-hidden w-full relative max-w-6xl mx-auto select-none">
          <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent" />
          <div className="marquee-inner flex will-change-transform min-w-[200%]" style={{ animationDuration: '15s' }}>
            <div className="flex items-center">
              {[...companyLogos, ...companyLogos].map((company, index) => (
                <img
                  key={index}
                  src={`https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/companyLogo/${company}.svg`}
                  alt={`${company} logo`}
                  className="w-28 h-14 object-contain mx-8 opacity-80 hover:opacity-100 transition-opacity duration-300"
                  draggable={false}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
          <div className="absolute right-0 top-0 h-full w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-gray-50 dark:from-gray-900 to-transparent" />
        </div>
      </section>

      {/* Weekend Getaways Section (MODIFIED) */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{t('home.weekendGetaways')}</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">{t('home.weekendDescription')}</p>
          <div className="mt-8">
            <HorizontalCarousel
              items={weekendGetaways}
              renderCard={(dest) => (
                <DestinationCard key={dest.name} {...dest} t={t} />
              )}
            />
          </div>
        </div>
      </section>

      {/* Iconic Global Destinations Section (MODIFIED) */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{t('home.globalDestinations')}</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">{t('home.globalDescription')}</p>
          <div className="mt-8">
            <HorizontalCarousel
              items={globalDestinations}
              renderCard={(dest) => (
                <DestinationCard key={dest.name} {...dest} t={t} />
              )}
            />
          </div>
        </div>
      </section>

      {/* Featured Activities Section (MODIFIED) */}
      <section className="py-16 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{t('home.featuredActivities')}</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">{t('home.activitiesDescription')}</p>
          <div className="mt-8">
            <HorizontalCarousel
              items={featuredActivities}
              renderCard={(activity) => (
                <ActivityCard key={activity.title} {...activity} t={t} />
              )}
            />
          </div>
        </div>
      </section>

      {/* Travel Tips Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{t('home.travelTips')}</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">{t('home.tipsDescription')}</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {travelTips.map((tip) => (
              <motion.div
                key={tip.title}
                className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                role="article"
                aria-label={`Travel tip: ${tip.title}`}
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{tip.title}</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{tip.description}</p>
                <Link
                  to={tip.link}
                  className="mt-4 inline-block text-green-500 hover:text-green-600 font-semibold focus:outline-none focus:ring-2 focus:ring-green-400"
                  aria-label={`Read more about ${tip.title}`}
                >
                  {t('common.readMore')}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <NewsletterSection />

      <Footer />
    </div>
  );
}

export default Home;