import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from './ThemeContext.jsx';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import FallbackImage from './FallbackImage';

// --- (BEST PRACTICE) ICONS & MOCK DATA MOVED TO SEPARATE FILES FOR CLEANLINESS ---
// To use this code, create these files in your project.
// import { SearchIcon, CloseIcon, NearbyIcon, LanguageIcon, SunIcon, MoonIcon, LogoIcon, HamburgerIcon } from './Icons.jsx';
// import { sponsoredContent, recentlyViewed } from './mockData.js';

// For demonstration, Icons and Mock Data are included here.
// --- ICONS (ENHANCEMENT: Added new icons for clarity and refactoring) ---
const SearchIcon = () => <svg className="h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const CloseIcon = () => <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>;
const NearbyIcon = () => <svg className="h-6 w-6 text-gray-600 dark:text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const LanguageIcon = () => <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>;
const SunIcon = () => <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="h-5 w-5"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>;
const MoonIcon = () => <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="h-5 w-5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>;
// --- NEW TRAVEL ICON ---
const LogoIcon = () => (
    <svg className="h-8 w-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
);
const HamburgerIcon = () => <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" /></svg>;

// --- MOCK DATA ---
const sponsoredContent = { name: 'Abu Dhabi', description: 'Sponsored by Experience Abu Dhabi', imageUrl: 'https://images.unsplash.com/photo-1570222432892-d3f8a6190184?w=200', path: '/destinations/abu-dhabi' };
const recentlyViewed = [
    { id: 1, name: 'Rome', location: 'Lazio, Italy', imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=200', path: '/destinations/rome' },
    { id: 2, name: 'Antico Arco', location: 'Rome, Lazio, Italy', imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200', path: '/restaurants/antico-arco' },
    { id: 3, name: 'Vatican Museums Tour', location: 'Rome, Lazio, Italy', imageUrl: 'https://images.unsplash.com/photo-1605217822927-4a413d03706e?w=200', path: '/tours/vatican-tour' },
    { id: 4, name: 'Chicago River Architecture', location: 'Chicago, United States', imageUrl: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=200', path: '/tours/chicago-architecture' },
];

// --- REUSABLE SUB-COMPONENTS (ENHANCEMENT: Code is now modular) ---

const LanguageSwitcher = () => {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    const handleLanguageChange = (lang) => {
        i18n.changeLanguage(lang);
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const languages = [
        { code: 'en', label: t('navbar.english') },
        { code: 'es', label: t('navbar.spanish') },
        { code: 'kn', label: t('kannada') },
    ];
    
    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-1.5 p-2 rounded-full transition-colors text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Change language"
            >
                <LanguageIcon />
                <span className="text-sm font-medium">{i18n.language.toUpperCase()}</span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-2 w-36 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                    >
                        {languages.map(({ code, label }) => (
                            <button
                                key={code}
                                onClick={() => handleLanguageChange(code)}
                                className={clsx(
                                    "w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center justify-between",
                                    i18n.language === code ? 'bg-coral/10 text-coral' : 'text-gray-700 dark:text-gray-200'
                                )}
                            >
                                <span>{label}</span>
                                {i18n.language === code && <span className="text-coral">✓</span>}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full transition-colors text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Toggle theme"
        >
            {theme === 'light' ? <SunIcon /> : <MoonIcon />}
        </button>
    );
};

// --- MAIN NAVBAR COMPONENT ---
const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
    const { t } = useTranslation();
    
    const navLinks = [
        { name: t('navbar.planYourTrip'), path: '/plan-trip' },
        { name: t('navbar.aiAssistance'), path: '/ai-assistance' },
        { name: t('navbar.tripIdeas'), path: '/trip-ideas' },
        { name: t('navbar.bookings'), path: '/bookings' }
    ];

    // State Management
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    
    // Refs
    const searchContainerRef = useRef(null);

    // --- Effects ---
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
                setIsSearchFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen || isMobileSearchOpen ? 'hidden' : 'auto';
        return () => { document.body.style.overflow = 'auto'; };
    }, [isMenuOpen, isMobileSearchOpen]);

    // --- Handlers ---
    const handleLogout = () => {
        setIsAuthenticated(false);
        setIsMenuOpen(false);
    };

    const closeAllOverlays = () => {
        setIsMenuOpen(false);
        setIsSearchFocused(false);
        setIsMobileSearchOpen(false);
    };

    // --- Reusable Search Dropdown Component (as requested, unchanged) ---
    const SearchDropdown = () => (
        <AnimatePresence>
            {isSearchFocused && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 w-full max-w-lg rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-xl overflow-hidden z-10"
                >
                    <div className="p-4 space-y-6">
                        <Link to="/nearby" onClick={closeAllOverlays} className="flex items-center gap-4 p-2 -m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            <div className="flex-shrink-0 bg-gray-100 dark:bg-gray-700 p-2 rounded-full"><NearbyIcon /></div>
                            <span className="font-semibold text-gray-800 dark:text-gray-100">{t('navbar.nearby')}</span>
                        </Link>
                        <div className="space-y-3">
                            <Link to={sponsoredContent.path} onClick={closeAllOverlays} className="flex items-center gap-4 p-2 -m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                <FallbackImage src={sponsoredContent.imageUrl} alt={sponsoredContent.name} className="h-12 w-12 rounded-md object-cover flex-shrink-0" query={sponsoredContent.name || sponsoredContent.path} />
                                <div>
                                    <p className="font-semibold text-gray-800 dark:text-gray-100">{sponsoredContent.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{sponsoredContent.description}</p>
                                </div>
                            </Link>
                        </div>
                        <hr className="border-gray-200 dark:border-gray-700" />
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-800 dark:text-gray-100">{t('navbar.recentlyViewed')}</h3>
                            {recentlyViewed.map((item) => (
                                <Link to={item.path} key={item.id} onClick={closeAllOverlays} className="flex items-center gap-4 p-2 -m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                    <FallbackImage src={item.imageUrl} alt={item.name} className="h-12 w-12 rounded-md object-cover flex-shrink-0" query={item.name || item.location} />
                                    <div>
                                        <p className="font-semibold text-gray-800 dark:text-gray-100 truncate">{item.name}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.location}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    // --- Style Constants ---
    const navClasses = 'fixed top-0 left-0 w-full z-50 font-inter bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-md border-b border-gray-200 dark:border-gray-700';
    const linkClasses = 'px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-coral transition-colors';
    
    return (
        <nav className={navClasses}>
            <div className="flex items-center justify-between px-4 md:px-8 py-3">
                <Link to="/" className="flex items-center gap-2" aria-label="Home page" onClick={closeAllOverlays}>
                    <LogoIcon />
                    <span className="text-xl font-bold text-gray-800 dark:text-gray-100">Safarly</span>
                </Link>

                {/* --- Desktop Navigation Links --- */}
                <div className="hidden md:flex items-center gap-4 lg:gap-6">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.path} className={linkClasses}>{link.name}</Link>
                    ))}
                </div>

                {/* --- Desktop Global Search Bar --- */}
                <div className="hidden md:flex flex-1 justify-center px-6 lg:px-10" ref={searchContainerRef}>
                    <div className="relative w-full max-w-lg">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"><SearchIcon /></span>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => setIsSearchFocused(true)}
                            placeholder={t('navbar.searchPlaceholder')}
                            className="w-full rounded-full bg-gray-100 dark:bg-gray-800 py-2.5 pl-11 pr-4 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coral/50 transition-all duration-300"
                        />
                        <SearchDropdown />
                    </div>
                </div>

                {/* --- Desktop Right-side Controls --- */}
                <div className="hidden md:flex items-center gap-2">
                    <LanguageSwitcher />
                    <ThemeToggle />
                    {isAuthenticated ? (
                        <button onClick={handleLogout} className="px-5 py-2 text-sm rounded-full font-semibold bg-coral text-white hover:bg-coral/90 shadow-sm hover:shadow-lg transition-all duration-300">{t('navbar.logout')}</button>
                    ) : (
                        <Link to="/login" className="px-5 py-2 text-sm rounded-full font-semibold bg-coral text-white hover:bg-coral/90 shadow-sm hover:shadow-lg transition-all duration-300">{t('navbar.login')}</Link>
                    )}
                </div>

                {/* --- Mobile Menu Toggles --- */}
                <div className="flex items-center gap-1 md:hidden">
                    <button onClick={() => setIsMobileSearchOpen(true)} className="p-2 rounded-full text-gray-700 dark:text-gray-200" aria-label="Open search"><SearchIcon /></button>
                    <ThemeToggle />
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-full text-gray-700 dark:text-gray-200" aria-label="Toggle menu">
                        <HamburgerIcon />
                    </button>
                </div>
            </div>
            
            {/* --- Mobile Search Overlay --- */}
            <AnimatePresence>
                {isMobileSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm md:hidden"
                    >
                        <div className="absolute top-4 right-4">
                            <button onClick={() => setIsMobileSearchOpen(false)} className="p-2 rounded-full text-gray-700 dark:text-gray-200" aria-label="Close search"><CloseIcon /></button>
                        </div>
                        <div className="flex items-start justify-center h-full pt-20 px-4" ref={searchContainerRef}>
                            <div className="relative w-full max-w-lg">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"><SearchIcon /></span>
                                <input
                                    type="text"
                                    autoFocus
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setIsSearchFocused(true)}
                                    placeholder={t('navbar.searchPlaceholder')}
                                    className="w-full rounded-full bg-gray-100 dark:bg-gray-800 py-3 pl-11 pr-4 text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coral/50"
                                />
                                <SearchDropdown />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            
            {/* NOTE: The mobile menu panel itself was not in the original code, but this structure is ready for it. */}
            
        </nav>
    );
};

export default Navbar;