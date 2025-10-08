import React, { useState } from 'react';
import useProductsData from '../Hooks/useProductsData';
import DataCard from '../components/DataCard';
import SkeletonLoader from '../components/SkeletonLoader';
import NotFound from './NotFound';

const AllApps = () => {

    const { products, loading } = useProductsData()
    const [search, setSearch] = useState('')
    const term = search.trim().toLocaleLowerCase()
    const searchedProducts = term
        ? products.filter(product =>
            product.title.toLocaleLowerCase().includes(term)
        )
        : products

    // console.log("Search Term:", searchedProducts.length);
    // console.log("Filtered Products:", searchedProducts);

    // const featuredProducts = products.slice(0, 6)
    return (
        <div className="mt-10 pb-10">
            {/* Header Section */}
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold">Our All Applications</h1>
                <p className="text-lg mt-4 text-gray-600">
                    Explore all apps on the market developed by us. We code for millions.
                </p>
            </div>


            <div className="flex justify-between items-center gap-4 flex-wrap my-5">
                <h1 className="text-lg font-semibold text-gray-800">({searchedProducts.length}) Apps Found</h1>

                <label className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2">
                    <svg
                        className="h-5 w-5 text-gray-500"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                    >
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>

                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        type="search"
                        placeholder="Search apps..."
                        className="outline-none w-40 sm:w-56"
                    />
                </label>
            </div>
            {loading ? (
                <SkeletonLoader count={searchedProducts.length} />
            ) : searchedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {searchedProducts.map((item) => (
                        <DataCard key={item.id} item={item} />
                    ))}
                </div>
            ) : (
                <NotFound/>

            )}

        </div>
    );
};

export default AllApps;
