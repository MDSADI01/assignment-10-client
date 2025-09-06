import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import MealsCard from "./MealsCard";

const Meals = () => {
  const [meals, setMeals] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchMeals = async () => {
    try {
      const res = await fetch(
        `https://final-project-server-two-zeta.vercel.app/meals?page=${page}&limit=6`
      );
      const data = await res.json();

      if (data.length === 0) {
        setHasMore(false); // no more meals
      } else {
        setMeals((prev) => [...prev, ...data]); // append new meals
        setPage((prev) => prev + 1);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMeals(); // initial load
  }, []);

  return (
    <InfiniteScroll
      dataLength={meals.length}
      next={fetchMeals}
      hasMore={hasMore}
      loader={<h4 className="text-center my-4">Loading...</h4>}
      endMessage={<p className="text-center my-4">No more meals to show</p>}
    >
      <div className="grid grid-cols-3 place-items-center gap-8 my-12">
        {meals.map((meal) => (
          <MealsCard key={meal._id} meal={meal} />
        ))}
      </div>
    </InfiniteScroll>
  );
};

export default Meals;
