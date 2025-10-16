import React from 'react';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const FindUs = () => {
    return (
        <div className='grid grid-cols-1 space-y-1'>
            <h2 className='font-semibold py-3'>Find Us One</h2>
            <button className="btn justify-start text-black bg-white border-[#005fd8] hover:underline">
                <FaFacebook className='text-blue-500'></FaFacebook>
                Facebook
            </button>

            <button className="btn justify-start text-black bg-white border-black hover:underline">
                <FaXTwitter></FaXTwitter> X
            </button>

            <button className="btn justify-start text-black bg-white border-red-500 hover:underline">
                <FaInstagram className='text-red-500'></FaInstagram>
                Instragram
            </button>
        </div>
    );
};

export default FindUs;