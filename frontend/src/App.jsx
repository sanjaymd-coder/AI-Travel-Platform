import React from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Footer from './components/Footer';
import LoginForm from './components/LoginForm';
import './App.css'; // Assuming you have a CSS file for global styles
import TripIdeas from './pages/Tripideas';
import DealsPage from './pages/DealsPage';
import DetailsPage from './pages/DetailsPage.jsx';
import PlanMyTrip from './pages/PlanMyTrip.jsx';
import AIAssistancePage from './pages/AIAssistancePage.jsx';

function App() {
    
    return (
        <Router>
            <div className="min-h-screen">
                    <Toaster position="bottom-right"
                    toastOptions={{
                        style: {
                            borderRadius: '12px',
                            background: '#333',
                            color: '#fff',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            boxShadow: '0 2px 12px rgba(0,0,0,0.15)'
                        }
                    }}
                />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/plan-trip" element={<DetailsPage />}/>
                    <Route path="/plan-my-trip" element={<PlanMyTrip />} />
                    <Route path="/ai-assistance" element={<AIAssistancePage />} />
                    <Route path="/trip-ideas" element={<TripIdeas/>} />
                    <Route path="/login" element={<LoginForm />} />
                
                    <Route path="/bookings" element={<DealsPage />} />
                    <Route path="/details/:searchQuery" element={<DetailsPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;