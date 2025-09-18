import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ setIsAuthenticated }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate successful login (replace with actual auth logic)
        if (email && password) {
            setIsAuthenticated(true);
            navigate('/'); // Redirect to homepage
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
            <div className="bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-200 max-w-96 mx-4 md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10">
                <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800 dark:text-gray-100">Welcome back</h2>
                <form onSubmit={handleSubmit}>
                    <input 
                        id="email" 
                        className="w-full bg-transparent border my-3 border-gray-500/30 outline-none rounded-full py-2.5 px-4 dark:text-gray-200" 
                        type="email" 
                        placeholder="Enter your email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                    />
                    <input 
                        id="password" 
                        className="w-full bg-transparent border mt-1 border-gray-500/30 outline-none rounded-full py-2.5 px-4 dark:text-gray-200" 
                        type="password" 
                        placeholder="Enter your password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required 
                    />
                    <div className="text-right py-4">
                        <a className="text-blue-600 dark:text-blue-400 underline" href="#">Forgot Password</a>
                    </div>
                    <button 
                        type="submit" 
                        className="w-full mb-3 bg-indigo-500 py-2.5 rounded-full text-white hover:bg-indigo-600 transition-colors"
                    >
                        Log in
                    </button>
                </form>
                <p className="text-center mt-4">
                    Don’t have an account? <a href="#" className="text-blue-500 dark:text-blue-400 underline">Signup</a>
                </p>
                <button 
                    type="button" 
                    className="w-full flex items-center gap-2 justify-center mt-5 bg-black py-2.5 rounded-full text-white hover:bg-gray-800 transition-colors"
                >
                    <img className="h-4 w-4" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/appleLogo.png" alt="appleLogo" />
                    Log in with Apple
                </button>
                <button 
                    type="button" 
                    className="w-full flex items-center gap-2 justify-center my-3 bg-white dark:bg-gray-700 border border-gray-500/30 py-2.5 rounded-full text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                    <img className="h-4 w-4" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleFavicon.png" alt="googleFavicon" />
                    Log in with Google
                </button>
            </div>
        </div>
    );
};

export default LoginForm;