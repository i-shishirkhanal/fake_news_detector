import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Analysis = () => {
    const location = useLocation();
    const result = location.state?.result;

    if (!result) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
                <Navbar />
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900">No Analysis Result Found</h2>
                        <p className="mt-4 text-lg text-gray-500">Please go back home and submit a URL or text.</p>
                        <Link to="/" className="mt-6 inline-block bg-indigo-600 px-6 py-3 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
                            Go Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'fake': return 'text-red-700 bg-red-100 border-red-200';
            case 'real': return 'text-green-700 bg-green-100 border-green-200';
            default: return 'text-yellow-700 bg-yellow-100 border-yellow-200';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
            <Navbar />
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">Analysis Report</h2>
                    <p className="mt-2 text-lg text-gray-600">AI-powered verification details</p>
                </div>

                <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl overflow-hidden border border-white/20">

                    {/* Status Banner */}
                    <div className="px-6 py-8 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-center bg-white/50">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Authenticity Status</h3>
                            <p className="text-sm text-gray-500 mt-1">Based on AI analysis of content patterns</p>
                        </div>
                        <span className={`mt-4 sm:mt-0 px-6 py-2 rounded-full text-lg font-bold uppercase tracking-wide border ${getStatusColor(result.status)}`}>
                            {result.status}
                        </span>
                    </div>

                    <div className="p-6 sm:p-10 space-y-8">

                        {/* Confidence Score */}
                        <div>
                            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Confidence Score</h4>
                            <div className="flex items-center">
                                <div className="w-full bg-gray-200 rounded-full h-4 mr-4">
                                    <div
                                        className={`h-4 rounded-full transition-all duration-1000 ease-out ${result.score > 70 ? 'bg-green-500' : result.score > 40 ? 'bg-yellow-500' : 'bg-red-500'
                                            }`}
                                        style={{ width: `${result.score}%` }}
                                    ></div>
                                </div>
                                <span className="text-lg font-bold text-gray-700">{result.score}/100</span>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="bg-indigo-50/50 rounded-xl p-6 border border-indigo-100">
                            <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-wider mb-3">Summary</h4>
                            <p className="text-gray-800 leading-relaxed">{result.summary}</p>
                        </div>

                        {/* Evidence */}
                        <div>
                            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Key Evidence</h4>
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {result.evidence?.map((item, index) => (
                                    <li key={index} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-start">
                                        <svg className="h-5 w-5 text-indigo-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-sm text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Article Preview */}
                        <div className="border-t border-gray-200 pt-8">
                            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Content Analyzed</h4>
                            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                {result.article?.title && (
                                    <h5 className="font-bold text-lg text-gray-900 mb-2">{result.article.title}</h5>
                                )}
                                <p className="text-gray-600 italic text-sm leading-relaxed mb-4">
                                    "{result.article?.text}"
                                </p>
                                <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                                    {result.article?.publisher && (
                                        <span className="flex items-center">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                                            {result.article.publisher}
                                        </span>
                                    )}
                                    {result.article?.published_at && (
                                        <span className="flex items-center">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                            {result.article.published_at}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="px-6 py-6 bg-gray-50 border-t border-gray-200 text-right">
                        <Link to="/" className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-sm font-bold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                            Analyze Another
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analysis;
