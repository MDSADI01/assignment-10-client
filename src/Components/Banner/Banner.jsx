import React from "react";
import BgImage from "../../assets/department-of-architecture9hQN2P9q97.jpg"

const Banner = () => {
  return (
    <div>
      <div className="hero min-h-screen " style={{ backgroundImage: `url(${BgImage})` }}>
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="flex-1 grid grid-cols-1 space-y-3 lg:grid-cols-2">
            <img
              src="https://i.postimg.cc/Wpm0pdJM/bijoy-ekattor-hall.jpg"
              className="max-w-sm rounded-full shadow-2xl lg:transform lg:-translate-y-10 w-50 h-50"
            />
            <img
              src="https://i.postimg.cc/RhHbw6Z4/755789df68b833eb30c7729793475720.jpg"
              className="max-w-sm rounded-full shadow-2xl lg:transform lg:translate-y-5 w-50 h-50"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white">
              A Hall With Memories And History
            </h1>
            <p className="py-6 font-bold text-white text-xl">
              Established 1990
            </p>
           <form>
           <input
              type="text"
              className="bg-white border-none w-60 h-10 rounded-full"
            />
            <button className="btn btn-primary h-10 ml-4">Search</button>
           </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
