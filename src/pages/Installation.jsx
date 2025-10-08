import React from 'react';

const Installation = () => {
    // const {products} = usePro
    return (

          <div className="max-w-5xl mx-auto px-4 py-10">
            {/* Header */}
            <div className="text-center mb-8 border border-dotted border-gray-300 rounded-md py-6">
              <h1 className="text-3xl font-bold text-gray-800">Your Installed Apps</h1>
              <p className="text-gray-500 mt-1">
                Explore All Trending Apps on the Market developed by us
              </p>
            </div>
      
            {/* Container */}
            <div className="border border-dotted border-gray-300 rounded-md p-5">
              {/* Top Section */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-700">1 Apps Found</h2>
                <button className="border border-gray-300 text-gray-600 px-3 py-1 rounded-md text-sm flex items-center gap-1 hover:bg-gray-100">
                  Sort By Size <span>▼</span>
                </button>
              </div>
      
              <div className="w-full gap-2 md:gap-100 flex justify-between items-center bg-white p-4 rounded-lg shadow-sm mb-4 hover:shadow-md transition">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-md bg-gray-200"></div>
      
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Forest: Focus For Productivity
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <p>⬇ 9M</p>
                      <p>⭐ 5</p>
                      <p>258 MB</p>
                    </div>
                  </div>
                </div>
      
                <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
                  Uninstall
                </button>
              </div>
      
              {/* App Card 2 */}
              <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm mb-4 hover:shadow-md transition">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-md bg-gray-200"></div>
      
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Forest: Focus For Productivity
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <p>⬇ 9M</p>
                      <p>⭐ 5</p>
                      <p>258 MB</p>
                    </div>
                  </div>
                </div>
      
                <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
                  Uninstall
                </button>
              </div>
       
              {/* App Card 3 */}
              {/* <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm mb-4 hover:shadow-md transition">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-md bg-gray-200"></div>
      
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Forest: Focus For Productivity
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <p>⬇ 9M</p>
                      <p>⭐ 5</p>
                      <p>258 MB</p>
                    </div>
                  </div>
                </div>
      
                <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
                  Uninstall
                </button>
              </div>  */}
            </div>
          </div>
        );
      };
      
      


export default Installation;