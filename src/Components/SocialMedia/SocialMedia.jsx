import React from 'react';
import Facebook from './Facebook/Facebook';
import Whatsapp from './Whatsapp/Whatsapp';
import Instagram from './Instagram/Instagram';

const SocialMedia = () => {
    return (
        <div className=' mb-8'>
            <h1 className='text-5xl font-extrabold text-center'>Our Contact Media</h1>
            <div className='grid grid-cols-1 space-y-2 lg:grid-cols-3 md:grid-cols-3 place-items-center my-15'>
            <Facebook></Facebook>
            <Whatsapp></Whatsapp>
            <Instagram></Instagram>
        </div>
        </div>
    );
};

export default SocialMedia;