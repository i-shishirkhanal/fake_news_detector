import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../services/apiClient';
import Navbar from '../components/Navbar';

const Home = () => {
    const [inputType, setInputType] = useState('url'); // 'url' or 'text'
    const [inputValue, setInputValue] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!inputValue) return;

        setLoading(true);
        try {
            const endpoint = inputType === 'url' ? '/analyze-url' : '/analyze-text';
            const payload = inputType === 'url' ? { url: inputValue } : { text: inputValue };

            const response = await apiClient.post(endpoint, payload);
            navigate('/analysis', { state: { result: response.data } });
        } catch (error) {
            console.error(error);
            alert('Analysis failed: ' + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
            <Navbar />
            <div className="flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <h2 className="mt-6 text-center text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                        Truth Seeker
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Uncover the truth behind the news with AI-powered analysis.
                    </p>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
                    <div className="bg-white/80 backdrop-blur-lg py-8 px-4 shadow-2xl sm:rounded-xl sm:px-10 border border-white/20">

                        {/* Toggle Switch */}
                        <div className="flex justify-center mb-6">
                            <div className="bg-gray-100 p-1 rounded-lg flex">
                                <button
                                    onClick={() => setInputType('url')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${inputType === 'url'
                                            ? 'bg-white text-indigo-600 shadow-sm'
                                            : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    Analyze URL
                                </button>
                                <button
                                    onClick={() => setInputType('text')}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${inputType === 'text'
                                            ? 'bg-white text-indigo-600 shadow-sm'
                                            : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    Analyze Text
                                </button>
                            </div>
                        </div>

                        <form className="space-y-6" onSubmit={handleAnalyze}>
                            <div>
                                <label htmlFor="input" className="block text-sm font-medium text-gray-700">
                                    {inputType === 'url' ? 'Article URL' : 'News Headline or Text'}
                                </label>
                                <div className="mt-1">
                                    {inputType === 'url' ? (
                                        <input
                                            id="input"
                                            name="input"
                                            type="url"
                                            required
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm transition-all"
                                            placeholder="https://example.com/news-article"
                                        />
                                    ) : (
                                        <textarea
                                            id="input"
                                            name="input"
                                            required
                                            rows={5}
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm transition-all"
                                            placeholder="Paste the news text or headline here..."
                                        />
                                    )}
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform transition-all duration-200 hover:scale-[1.02] ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? (
                                        <span className="flex items-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Analyzing...
                                        </span>
                                    ) : (
                                        'Analyze Veracity'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
