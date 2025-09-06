import React from 'react';


const MealsUpcomingCard = ({mup}) => {
   
  const {name,image,_id} = mup;
    return (
        <div>
        <div className="card bg-base-100 shadow-sm">
          <figure className="px-10 pt-10">
            <img
              src={image}
          
              className="rounded-2xl w-70 h-40 object-cover"
            />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{name}</h2>
          </div>
        </div>
      </div>
    );
};

export default MealsUpcomingCard;