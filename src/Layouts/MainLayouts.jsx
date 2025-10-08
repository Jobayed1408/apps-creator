import React from 'react';
import Footer from '../components/Footer';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import { Toaster } from 'react-hot-toast';

const MainLayouts = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <Navbar />
            <main className="flex-1  mx-auto  max-w-screen-xl w-full px-4 md:px-8 lg:px-12 py-4 md:py-8 lg:py-12 ">
            <Toaster position="top-right" reverseOrder={false} />
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayouts;