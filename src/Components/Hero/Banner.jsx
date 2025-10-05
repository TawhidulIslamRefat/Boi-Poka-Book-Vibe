import React from 'react';
import bookimage from '../../assets/pngwing 1.png'
const Banner = () => {
    return (
        <div className='flex justify-between items-center bg-[#1313130d] px-[220px] py-[200px] rounded-[8px] mt-[50px] mb-[100px]'>
            <div className='space-y-8'>
               <h1 className='text-5xl font-bold leading-18'>
                 Books to freshen up your bookshelf
               </h1>
               <button className="text-[18px] font-semibold bg-[#23BE0A] text-white px-6 py-3 rounded-[8px]">View The List</button>
            </div>
            <div>
                <img src={bookimage} alt="Banner Books" />
            </div>
        </div>
    );
};

export default Banner;