import React, { useEffect, useState } from "react";
import MealsUpcomingCard from "./MealsUpcomingCard";

const MealsUpcoming = () => {
  const [mealsUpcoming, setMealsUpcoming] = useState([]);

  useEffect(() => {
    fetch("https://final-project-server-two-zeta.vercel.app/upcomingMeals")
      .then((res) => res.json())
      .then((data) => setMealsUpcoming(data));
  }, []);

  return (
    <div>
      <h1 className="font-extrabold text-2xl text-center my-5">
        Upcoming Meals
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3  space-x-4 my-12 mx-6">
        {mealsUpcoming.map((mup) => (
          <MealsUpcomingCard key={mup._id} mup={mup}></MealsUpcomingCard>
        ))}
      </div>
    </div>
  );
};

export default MealsUpcoming;
