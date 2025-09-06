import React from "react";
import { Link } from "react-router";

const MealsCard = ({meal}) => {
    const {image, name,_id} = meal;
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
         
          <div className="card-actions">
          <Link to={`/mealsDetails/${_id}`}><button className="btn btn-primary">Details</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealsCard;
