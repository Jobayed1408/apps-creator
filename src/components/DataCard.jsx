import React from 'react';
import { Link } from 'react-router';
import icon from '../../assets/icon-downloads.png' 
import ratingImg from "/assets/icon-ratings.png"

const DataCard = ({ item }) => {
  return (
    <Link to={`/appdetails/${item.id}`}>
      <div className="border bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">

        <img
          src={item.image}
          alt={item.title}
          className="w-full h-50 object-cover p-1  border-b"
        />

        <div className="p-4 ">
          <h3 className="text-sm font-semibold mb-2">{item.title}</h3>


          <div className='flex justify-between'>
            <div className='flex gap-1 items-center p-1 rounded-lg'>
              <img src={icon} className='h-4' alt="" />
              <p className="text-gray-600 text-sm mb-1">
                {(item.downloads / 1000000).toFixed(1)}M
              </p>
            </div>


            <div className='bg-red-100 text-red-500 flex items-center p-1 rounded-lg'>
              <img src={ratingImg} className='h-4' alt="" />
              <p className=" text-sm">
                {item.ratingAvg}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>

  );
};

export default DataCard;