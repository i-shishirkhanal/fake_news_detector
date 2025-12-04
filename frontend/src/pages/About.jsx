import React from 'react';
import Navbar from '../components/Navbar';

const About = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
            <Navbar />
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white/80 backdrop-blur-lg shadow-xl sm:rounded-2xl p-8 sm:p-12 border border-white/20">
                    <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-8">
                        About TruthSeeker
                    </h2>

                    <div className="prose prose-indigo text-gray-600 max-w-none">
                        <p className="mb-6 text-lg leading-relaxed">
                            In an era of information overload, distinguishing truth from fabrication is more challenging than ever.
                            <strong>TruthSeeker</strong> is an advanced AI-powered tool designed to empower users to verify the authenticity of news articles and headlines instantly.
                        </p>

                        <div className="grid md:grid-cols-2 gap-8 my-10">
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                                <h3 className="text-xl font-bold text-indigo-900 mb-3 flex items-center">
                                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    Powered by Gemini AI
                                </h3>
                                <p>
                                    We leverage Google's cutting-edge Gemini API to analyze content for subtle patterns of bias,
                                    logical fallacies, sensationalism, and factual inconsistencies that human readers might miss.
                                </p>
                            </div>
                            <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
                                <h3 className="text-xl font-bold text-purple-900 mb-3 flex items-center">
                                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    Instant Verification
                                </h3>
                                <p>
                                    Get a comprehensive credibility report in seconds. We provide a confidence score, a concise summary,
                                    and a list of key evidence so you can understand <em>why</em> a story might be fake or real.
                                </p>
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mt-10 mb-4">How It Works</h3>
                        <ol className="list-decimal pl-5 space-y-4 marker:text-indigo-600 marker:font-bold">
                            <li className="pl-2"><strong>Input:</strong> Paste a URL to a news article or enter a headline/text directly.</li>
                            <li className="pl-2"><strong>Extraction & Cleaning:</strong> Our system scrapes the main content, removing ads, popups, and irrelevant clutter.</li>
                            <li className="pl-2"><strong>AI Analysis:</strong> The clean text is processed by Gemini AI, evaluating it against vast datasets of misinformation patterns.</li>
                            <li className="pl-2"><strong>Report Generation:</strong> We present a detailed, easy-to-read report with a final verdict.</li>
                        </ol>

                        <div className="mt-12 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                            <h3 className="text-lg font-bold text-yellow-800 mb-2">Disclaimer</h3>
                            <p className="text-yellow-700 text-sm">
                                This tool is intended for educational and informational purposes only. While we strive for high accuracy, AI models can make mistakes.
                                Always cross-reference information with multiple reputable sources. The "Fake" or "Real" labels are probability-based assessments, not absolute truths.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
