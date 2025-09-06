import React from 'react';
import Dashboard from './Dashboard';
import { Outlet } from 'react-router';
import Footer from '../../Components/Footer/Footer';

const DashboardLayout = () => {
    return (
        <div>
            <div>
            <div className='flex mx-20 my-20 '>
            <div className='bg-base-300 p-16 rounded-2xl'>
            <img className='w-40 h-40 mb-4 mx-auto' src="https://i.postimg.cc/hGdB4wqc/755789df68b833eb30c7729793475720.jpg"/>
            <h1 className='font-extrabold text-xl mb-2'>Kabi Kazi Nazrul Islam Hall</h1>
              <Dashboard></Dashboard>
            </div>
            <div className='bg-base-300 ml-14 rounded-2xl w-full'>
              <Outlet></Outlet>
            </div>
           
        </div>
        <Footer></Footer>
        </div>
        </div>
    );
};

export default DashboardLayout;