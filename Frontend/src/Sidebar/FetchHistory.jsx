import React, { useState, useEffect } from 'react';
import { XMarkIcon, ClockIcon } from '@heroicons/react/24/outline';

const FetchHistory = ({ isExpanded, onToggle }) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // For now, use mock data since API might not exist
                const mockData = [
                    { id: 1, action: "Logged in", time: "2 hours ago", type: "login" },
                    { id: 2, action: "Viewed Dashboard", time: "3 hours ago", type: "view" },
                    { id: 3, action: "Downloaded file", time: "1 day ago", type: "download" },
                    { id: 4, action: "Updated profile", time: "2 days ago", type: "update" },
                ];
                
                setHistory(mockData);
                setLoading(false);
                
                // Uncomment this when you have a real API
                // const response = await fetch("/api/history");
                // const data = await response.json();
                // setHistory(data);
            } catch (error) {
                console.error("Error fetching history:", error);
                setLoading(false);
            }
        };
        
        if (isExpanded) {
            fetchData();
        }
    }, [isExpanded]);

    return (
        <>
            {/* History Sidebar */}
            <div className={`fixed left-16 top-0 h-screen bg-white shadow-xl z-30 transition-all duration-300 ease-in-out ${
                isExpanded ? 'w-80 opacity-100' : 'w-0 opacity-0'
            } overflow-hidden`}>
                <div className="p-6">
                    {/* Close Button */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
                        <button 
                            onClick={onToggle}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <XMarkIcon className="h-5 w-5 text-gray-500" />
                        </button>
                    </div>

                    {/* History Content */}
                    {loading ? (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-600 mx-auto"></div>
                            <p className="text-gray-500 mt-2">Loading history...</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {history.map((item) => (
                                <div key={item.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <ClockIcon className="h-5 w-5 text-gray-400 mt-1" />
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-800">{item.action}</p>
                                        <p className="text-sm text-gray-500">{item.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Overlay */}
            {isExpanded && (
                <div 
                    className="fixed inset-0 bg-white bg-opacity-25 z-20"
                    onClick={onToggle}
                ></div>
            )}
        </>
    );
};

export default FetchHistory;
