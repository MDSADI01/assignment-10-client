import React from "react";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="grid place-items-center my-20">
      <div className="card bg-base-100 w-full shadow-sm">
        <figure className="px-10 pt-10">
          <img
            src="https://i.postimg.cc/gJVJ3JZ9/white-toaster-two-burnt-pieces-260nw-1497258782.jpg"
            alt="Shoes"
            className="rounded-xl object-cover"
          />
        </figure>
        <div className="card-body items-center text-center">
          <div className="card-actions">
            <Link to="/">
              {" "}
              <button className="btn btn-primary">Return To Home Page</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
