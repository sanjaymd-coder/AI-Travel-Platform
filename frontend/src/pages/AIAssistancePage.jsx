import React, { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  GoogleMap,
  LoadScript,
  DirectionsRenderer,
} from "@react-google-maps/api";
import ReactMarkdown from "react-markdown";
import "./AIAssistancePage.css";

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const libraries = ["places"]; // Required for Directions Service

// --- UI & Icon Components ---
const SendIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
    </svg>
);
const AIAvatar = () => <div className="avatar ai-avatar">AI</div>;
const TypingIndicator = () => (
    <div className="typing-indicator"><span></span><span></span><span></span></div>
);

// --- Enhanced Mock AI API ---
// IMPORTANT: Now includes coordinates for POIs to make them interactive
const getAIResponse = async (prompt) => {
    const lowerCasePrompt = prompt.toLowerCase();
    let response = {
        text: `I can help with that! Tell me more about your travel preferences for "${prompt}".`,
        location: null, pois: [],
    };

    if (lowerCasePrompt.includes("paris")) {
        response = {
            text: `Paris! ✨ Here's a great 3-day plan with some key locations you can add to your route:`,
            location: { name: "Paris, France", coords: { lat: 48.8566, lng: 2.3522 } },
            pois: [
                { name: "Louvre Museum", coords: { lat: 48.8606, lng: 2.3376 } },
                { name: "Eiffel Tower", coords: { lat: 48.8584, lng: 2.2945 } },
                { name: "Palace of Versailles", coords: { lat: 48.8049, lng: 2.1204 } },
            ],
        };
    } else if (lowerCasePrompt.includes("goa")) {
        response = {
            text: `A beach trip to Goa! 🌊 It's known for its beautiful coastline. Here are some popular spots you can visit.`,
            location: { name: "Goa, India", coords: { lat: 15.2993, lng: 74.124 } },
            pois: [
                { name: "Baga Beach", coords: { lat: 15.558, lng: 73.7535 } },
                { name: "Palolem Beach", coords: { lat: 15.01, lng: 74.0231 } },
            ],
        };
    }
    return new Promise((resolve) => setTimeout(() => resolve(response), 1200));
};


// --- Main Component ---
function AIAssistance() {
    const [messages, setMessages] = useState([
        { sender: "ai", text: "Hello! I'm your personal travel assistant. ✨\n\nTell me a destination and I'll help you craft an itinerary.", },
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [userLocation, setUserLocation] = useState(null);

    // --- NEW State for Interactive Map ---
    const [destination, setDestination] = useState(null);
    const [stops, setStops] = useState([]); // Array of stop objects { name, coords }
    const [potentialStops, setPotentialStops] = useState([]); // POIs from AI
    const [directions, setDirections] = useState(null);

    const chatEndRef = useRef(null);

    // Get user's geolocation on mount
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude }),
                (error) => console.error("Geolocation error:", error)
            );
        }
    }, []);
    
    // Scroll chat to the bottom on new messages
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    // --- NEW: Function to calculate and display route ---
    const calculateAndDisplayRoute = useCallback(() => {
        if (!userLocation || !destination) return;

        const directionsService = new window.google.maps.DirectionsService();
        
        const waypoints = stops.map(stop => ({
            location: stop.coords,
            stopover: true,
        }));

        directionsService.route(
            {
                origin: userLocation,
                destination: destination.coords,
                waypoints: waypoints,
                optimizeWaypoints: true,
                travelMode: window.google.maps.TravelMode.DRIVING,
            },
            (result, status) => {
                if (status === window.google.maps.DirectionsStatus.OK) {
                    setDirections(result);
                } else {
                    console.error(`Directions request failed due to ${status}`);
                    alert("Could not calculate directions for the selected stops.");
                }
            }
        );
    }, [userLocation, destination, stops]);

    // --- NEW: Recalculate route whenever stops or destination change ---
    useEffect(() => {
        if (destination) {
            calculateAndDisplayRoute();
        }
    }, [stops, destination, calculateAndDisplayRoute]);


    const handleSendMessage = async (message) => {
        const trimmed = message.trim();
        if (!trimmed || isLoading) return;

        // Reset previous journey
        setDirections(null);
        setDestination(null);
        setStops([]);
        setPotentialStops([]);

        setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
        setInputValue("");
        setIsLoading(true);

        try {
            const aiResult = await getAIResponse(trimmed);
            // Add AI response to messages, including POIs with buttons
            setMessages((prev) => [...prev, { ...aiResult, sender: "ai" }]);

            if (aiResult.location) {
                setDestination(aiResult.location);
                setPotentialStops(aiResult.pois || []);
            }
        } catch (error) {
            setMessages((prev) => [...prev, { sender: "ai", text: "Oops! Something went wrong." }]);
        } finally {
            setIsLoading(false);
        }
    };

    // --- NEW: Handlers for adding and removing stops ---
    const handleAddStop = (stopToAdd) => {
        if (!stops.some(s => s.name === stopToAdd.name)) {
            setStops(prevStops => [...prevStops, stopToAdd]);
        }
    };

    const handleRemoveStop = (indexToRemove) => {
        setStops(prevStops => prevStops.filter((_, index) => index !== indexToRemove));
    };


    return (
        <div className="ai-page-wrapper">
            <Navbar />
            <div className="ai-assistance-page">
                {/* Map Section */}
                <div className="ai-map-container">
                    <LoadScript googleMapsApiKey={apiKey} libraries={libraries}>
                        <GoogleMap
                            mapContainerStyle={{ width: "100%", height: "100%" }}
                            center={userLocation || { lat: 20.5937, lng: 78.9629 }}
                            zoom={userLocation ? 10 : 4}
                        >
                            {directions && (
                                <DirectionsRenderer options={{ directions: directions }} />
                            )}
                        </GoogleMap>
                    </LoadScript>
                </div>

                {/* Chat Section */}
                <div className="ai-chat-container">
                    <div className="ai-chat-history">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`message-bubble-wrapper ${msg.sender}`}>
                                {msg.sender === "ai" && <AIAvatar />}
                                <div className="message-bubble">
                                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                                    {/* If the message is from the AI and has POIs, render buttons */}
                                    {msg.sender === 'ai' && msg.pois && (
                                        <div className="poi-buttons">
                                            {msg.pois.map((poi) => (
                                                <button key={poi.name} onClick={() => handleAddStop(poi)}>
                                                    Add "{poi.name}" as Stop
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="message-bubble-wrapper ai"><AIAvatar /><div className="message-bubble"><TypingIndicator /></div></div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    {/* --- NEW: Display for current stops --- */}
                    {stops.length > 0 && (
                        <div className="stops-list-area">
                            <h4>Current Stops:</h4>
                            <ul>
                                {stops.map((stop, index) => (
                                    <li key={index}>
                                        {stop.name}
                                        <button className="remove-stop-btn" onClick={() => handleRemoveStop(index)}>
                                            &times;
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="ai-chat-input-area">
                        {/* Input Form */}
                        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }} className="ai-chat-input-form">
                            <input
                                className="ai-chat-input" value={inputValue} onChange={(e) => setInputValue(e.target.value)}
                                placeholder="e.g., Plan a trip to Goa" disabled={isLoading}
                            />
                            <button type="submit" className="ai-send-button" disabled={!inputValue.trim() || isLoading}><SendIcon /></button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default AIAssistance;