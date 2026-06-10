import React from 'react';
import banner from '../assets/banner.jpg';
import shirt from "../assets/images.jpeg"

const Banner = () => {
    
    return (
        <>
            <div
                className='bg-cover bg-no-repeat bg-center w-full h-125' style={{ backgroundImage: `url(${banner})` }}>
                    <h1 className='text-5xl text-black text-center'>Here We Go!</h1>
                    <div className='block mx-auto pt-10 pb-4 mt-10 w-80 bg-white rounded-xl'>
                        <img src={shirt} alt="" className='block mx-auto' />
                        <h1 className='text-black text-3xl text-center'>wanna buy?</h1>
                        <button className='bg-black text-white rounded-lg px-4 py-2 block mx-auto mt-2'>buy</button>
                    </div>
            </div>
            
        </>
    );
}

export default Banner;