import React from 'react';
import SocialLogin from './SocialLogin';
import FindUs from '../Components/FindUs/FindUs';
import QZone from '../Components/Q-Zone/QZone';

const RightSide = () => {
    return (
        <div className='items-center ml-5 space-y-3 justify-end grid grid-cols-1'>
            <SocialLogin></SocialLogin>
            <FindUs></FindUs>
            <QZone></QZone>
        </div>
    );
};

export default RightSide;