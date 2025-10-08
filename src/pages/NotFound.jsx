import React from 'react';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center mt-20">
                    <div className="bg-white border border-gray-200 rounded-xl shadow-md p-10 flex flex-col items-center gap-4">
                        {/* Icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-16 w-16 text-gray-300 animate-bounce"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 12h6m-3-3v6m-6 3h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>

                        {/* Text */}
                        <h2 className="text-2xl font-bold text-gray-700">
                            Oops! No apps found.
                        </h2>
                        <p className="text-gray-500 text-center">
                            Try adjusting your search or explore other categories to find apps.
                        </p>
                    </div>
                </div>
    );
};

export default NotFound;