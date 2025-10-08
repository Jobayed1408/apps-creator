import React from 'react';
import { Link, useRouteError } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
const ErrorPage = () => {
    const error = useRouteError();
    return <div>
        <Navbar />
        {error.message}
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-5">
            <img src="https://i.ibb.co.com/Hf1b3dz7/404.jpg" className='w-2/3' alt="" />
     
      <Link
        to="/"
        className="px-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white hover:opacity-90 transition duration-300"
      >
        Go Back Home
      </Link>
    </div>
        <Footer />
    </div>;

};

export default ErrorPage;