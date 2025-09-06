import React from 'react';
import { NavLink } from 'react-router';

const Dashboard = () => {
  return (
    <div>
       <div> 
            <div><NavLink to="profile"><button className='btn w-full'>Profile</button></NavLink></div>
            <div><NavLink to="requestedMeals"><button className='btn w-full'>Requested Meals</button></NavLink></div>
            <div><NavLink to="myReviews"><button className='btn w-full'>My Reviews</button></NavLink></div>
            <div><NavLink to="paymentHistory"><button className='btn w-full'>Payment History</button></NavLink></div>
            <div><NavLink to="/"><button className='btn w-full'>Return to Home</button></NavLink></div>
            </div>
      
    </div>
  );
};

export default Dashboard;