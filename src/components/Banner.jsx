import React from 'react';
import banner from '../assets/banner.jpg';

const Banner = () => {
    return (
        <>
            <div
                className='bg-cover bg-no-repeat bg-center w-full h-125' style={{ backgroundImage: `url(${banner})` }}>
            </div>
        </>
    );
}

export default Banner;