import React, { useState } from 'react';
import { Link, useParams } from 'react-router'
import useProductsData from '../Hooks/useProductsData';
import { BarChart } from '@mui/x-charts/BarChart';
import toast from 'react-hot-toast';
import icons from "/assets/icon-ratings.png";
import downloadsIcons from "/assets/icon-downloads.png";
import reviewIcon from "/assets/icon-review.png";


const AppDetails = () => {
    const [installButton, setInstallButton] = useState(true)
    const { id } = useParams()
    const { products, loading } = useProductsData()
    const product = products.find(p => String(p.id) == id)
    // console.log(product);

    const handleAddToWishList = () => {
        const existingWishlist = JSON.parse(localStorage.getItem('wishlist'));
        let updatedList = [];
    
        if (existingWishlist) {
            const isDuplicate = existingWishlist.some(p => p.id === product.id);
            if (isDuplicate) return toast.success(`"${product.title}" already installed! `, {
                duration: 3000,
                position: 'top-center',
            });
            updatedList = [...existingWishlist, product];
        } else {
            updatedList = [product];
        }
    
        localStorage.setItem('wishlist', JSON.stringify(updatedList));
    }; 

    const handleButton = () => {
        if (!installButton) return;
        setInstallButton(false);
        toast.success(`${product.title}  installed successfully! 🎉`, {
            duration: 3000,
            position: 'top-center',
        });
    }

    
    if (loading) <p>Loading ...</p>

    const { image, title, downloads, ratingAvg, reviews, ratings, size, description } = product || {}


    return (
        <div>
            <div className="flex gap-5 py-3 flex-col md:flex-row w-full rounded-lg hover:shadow-lg transition overflow-hidden my-5">

                <img
                    src={image}
                    alt={title}
                    className="w-full md:w-1/3 h-60 object-cover p-1 rounded-xl bg-white"
                />


                <div className=" w-full px-3">
                    <h3 className="text-2xl font-bold mb-2">{title}</h3>
                    <h3 className="text-lg font-semibold mb-2">Developed by: productive.io</h3>

                    <hr className='text-gray-300 my-5' />
                    <div className='flex justify-between gap-3 pr-5'>
                        <div className=' gap-1 items-center'>
                            <img src={downloadsIcons} className='h-6 ' alt="" />
                            <p>Downloads</p>
                            <p className="text-gray-600 text-2xl font-bold mb-1">
                                {(downloads / 1000000).toFixed(1)}M
                            </p>
                        </div>


                        <div className='items-center'>
                            <img src={icons} className='h-6' alt="" />
                            <p>Average ratings</p>
                            <p className=" text-2xl font-bold">
                                {ratingAvg}
                            </p>
                        </div>
                        <div className=' items-center'>
                            <img src={reviewIcon} className='h-6' alt="" />
                            <p>Total reviews</p>
                            <p className=" text-2xl font-bold">
                                {(reviews / 1000)}K
                            </p>
                        </div>
                    </div>
                    <Link
                        onClick={(() => {handleButton(); handleAddToWishList()})}
                        to="#"
                        className={`inline-block mt-5 px-6 py-2 rounded-lg font-semibold 
 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
 text-white text-center hover:opacity-90 transition duration-300 disabled ${!installButton ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {
                            installButton ? `Install Now (${size}MB)` : 'Installed'

                        }
                    </Link>

                </div>
            </div>
            <hr className='text-gray-300' />
            <div className='my-5'>
                <h1 className='text-3xl  font-semibold mb-4'>Ratings</h1>

                {ratings && ratings.length > 0 ? (
                    <BarChart
                        dataset={[...ratings].reverse().map(r => ({ star: r.name, count: r.count }))}
                        yAxis={[{ scaleType: 'band', dataKey: 'star' }]}
                        series={[{ dataKey: 'count', label: 'Number of Ratings' }]}
                        layout="horizontal"
                        height={400}
                        margin={{ left: 60 }}
                        xAxis={[{ label: 'Number of Ratings' }]}
                    />
                ) : (
                    <p className='text-gray-500'>No ratings available.</p>
                )}
            </div>
            <hr className='text-gray-300' />

            <div className='mt-5 mb-3'>
                <h1 className='text-3xl  font-semibold'>Description</h1>
                <p>{description}</p>
            </div>
        </div >
    );
};

export default AppDetails;