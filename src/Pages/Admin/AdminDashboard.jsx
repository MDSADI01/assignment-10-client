import React from 'react';
import { NavLink } from 'react-router';

const AdminDashboard = () => {
    return (
        <div>
            <div> 
            <div><NavLink to="adminProfile"><button className='btn w-full'>Admin Profile</button></NavLink></div>
            <div><NavLink to="manageUsers"><button className='btn w-full'>Manage Users</button></NavLink></div>
            <div><NavLink to="addMeals"><button className='btn w-full'>Add Meal</button></NavLink></div>
            <div><NavLink to="allMeals"><button className='btn w-full'>All Meals</button></NavLink></div>
            <div><NavLink to="allReviews"><button className='btn w-full'>All Reviews</button></NavLink></div>
            <div><NavLink to="serveMeals"><button className='btn w-full'>Serve Meals</button></NavLink></div>
            <div><NavLink to="upcomingMeals"><button className='btn w-full'>Upcoming Meals</button></NavLink></div>
            <div><NavLink to="/"><button className='btn w-full'>Return to Home</button></NavLink></div>
            </div>
        </div>
    );
};

export default AdminDashboard;