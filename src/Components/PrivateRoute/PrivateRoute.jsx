import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {


   const {user,loading}= useContext(AuthContext);
   const location = useLocation();


   if(!user){
    return <Navigate to="/login" state={{ from: location }} replace />;
   }
   

   if(loading){
    return <div className="flex justify-center items-center h-screen">
      <span className="loading loading-spinner loading-xl"></span>
    </div>
   }

    return (
      children
    );
};

export default PrivateRoute;