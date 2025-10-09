import React from 'react';
import { FaGooglePlay } from 'react-icons/fa';
import { SiAppstore } from 'react-icons/si';
import { Link } from 'react-router';
import DataCard from '../../components/DataCard';
import useProductsData from '../../Hooks/useProductsData';
import SkeletonLoader from '../../components/SkeletonLoader';
import hero from "/assets/hero.png"

const Home = () => {

    const { products, loading } = useProductsData()


    return (
        <div>
            <div className='text-center mt-10 flex items-center flex-col'>
                <h1 className='text-4xl'>We Build <br /> <span className='text-[#632EE3]'>Productive</span> Apps</h1>
                <h1 className='max-w-[800px] mt-5'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</h1>
                <div className="flex justify-center mt-5 gap-4">

                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-100 transition">
                        <FaGooglePlay size={20} color="#34A853" />
                        <a
                            href="https://play.google.com/store/games?device=windows&pli=1"
                            target="_blank"
                        >Google Play</a>

                    </button>

                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-100 transition">
                        <SiAppstore size={20} color="#0A84FF" />
                        <a
                            href="https://www.apple.com/app-store/"
                            target="_blank"
                        >App Store</a>

                    </button>
                </div>
                <img src={hero} className='mt-10' alt="" />
            </div>

            {/* trusted part  */}

            <div className="w-full pb-5 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex flex-col items-center justify-center text-white text-2xl font-bold">
                <h1 className='text-2xl  md:text-4xl my-5'>Trusted by Millions, Built for You</h1>
                <div className='flex flex-col md:flex-row gap-5 md:gap-15 '>
                    <div className='text-center border md:border-0 p-5 rounded-3xl'>
                        <p className='text-xl md:text-sm text-white mt-5'>Total Downloads</p>
                        <h1 className='text-2xl  md:text-4xl text-white mt-5'>29.6M</h1>
                        <p className='text-sm text-white mt-5'>21% more than last month</p>
                    </div>
                    <div className='text-center border md:border-0 p-5 rounded-3xl'>
                        <h1 className='text-xl md:text-sm text-white mt-5'>Total Reviews</h1>
                        <h1 className='text-2xl  md:text-4xl text-white mt-5'>906K</h1>
                        <h1 className='text-sm text-white mt-5'>49% more than last month</h1>
                    </div>
                    <div className='text-center border md:border-0 p-5 rounded-3xl'>
                        <h1 className='text-xl md:text-sm text-white mt-5'>Active Apps</h1>
                        <h1 className='text-2xl  md:text-4xl text-white mt-5'>132+</h1>
                        <h1 className='text-sm text-white mt-5'>21% more than last month</h1>
                    </div>
                </div>
            </div>

            {/* Trending apps section */}
            <div className='text-center'>
                <h1 className='mt-10 text-4xl'>Trending Apps</h1>
                <p className='mt-5'>Explore All Trending Apps on the Market developed by us</p>
            </div>

            {
                loading ? <SkeletonLoader count={8} /> : <div className="max-w-[1180px] mx-auto p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {
                            products.slice(0, 8).map((item) => (
                                <DataCard key={item.id} item={item} />
                            ))}
                    </div>
                </div>
            }

            <div className="flex justify-center mt-10">
                <Link
                    to="/apps"
                    className="px-6 py-2 rounded-lg font-semibold 
               bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
               text-white hover:opacity-90 transition duration-300"
                >
                    Show All
                </Link>
            </div>




        </div>
    );
};

export default Home;