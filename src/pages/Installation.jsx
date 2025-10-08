import React, {  useEffect, useState } from 'react';
import {  toast } from 'react-hot-toast';

const Installation = () => {
  const [savedList, setSavedList] = useState([])
  const [order, setOrder] = useState('none')

  useEffect(() => {
    const savedListData = JSON.parse(localStorage.getItem('wishlist'))
    if (savedListData) setSavedList(savedListData)
  }, [])

const handleUninstall = (id) => {
    const uninstallApp =savedList.find(app => app.id === id)
    toast.success(`${uninstallApp.title} app succesfully uninstalled`);
    const updateList = savedList.filter(app => app.id !== id)
    setSavedList(updateList)
    localStorage.setItem('wishlist', JSON.stringify(updateList))


  }

  const handleSort=(() => {

    if (order ==='asc') {
      return [...savedList].sort((a,b) => a.downloads - b.downloads)
    }
    if(order === 'dsc') {
      return [...savedList].sort((a,b) => b.downloads - a.downloads)
    }
    else return savedList
  }) ()

  // console.log(savedList.length);


  return (

    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="text-center mb-8 border border-dotted border-gray-400 rounded-md py-6">
        <h1 className="text-3xl font-bold text-gray-800">Your Installed Apps</h1>
        <p className="text-gray-500 mt-1">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="border border-dotted border-gray-400 rounded-md p-5">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-700">{savedList.length} Apps Found</h2>

          <select value={order} onChange={(e) => setOrder(e.target.value)} className='font-semibold select border p-2 rounded-lg'>
            <option value='none'>Sort by downloads</option>
            <option value='asc'>Low to High</option>
            <option value='dsc'>High to Low</option>
          </select>

        </div>
        {savedList.length > 0 ? (
          <div>
          {
            handleSort.map((app) => (
              <div
                key={app.id}
                className="w-full flex justify-between items-center bg-white p-4 rounded-lg shadow-sm mb-4 hover:shadow-md transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-14 h-14 rounded-md object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{app.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <p>⬇ {(app.downloads / 1000000).toFixed(1)}M</p>
                      <p>⭐ {app.ratingAvg}</p>
                      <p>{app.size} MB</p>
                    </div>
                  </div>
                </div>
  
                <button
                  onClick={() => handleUninstall(app.id)}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Uninstall
                </button>
              </div>
            ))
          }
          </div>
        )
         
         : (
          
          <p className="text-center text-gray-500">No apps installed yet.</p>
        )} 

      </div>
    </div>
  );
};




export default Installation;