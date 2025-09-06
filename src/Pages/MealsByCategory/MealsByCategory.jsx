import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const MealsByCategory = () => {
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const categories = ["All", "Breakfast", "Lunch", "Dinner"];

  useEffect(() => {
    axios
      .get("https://final-project-server-two-zeta.vercel.app/meals")
      .then((res) => setMeals(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredMeals =
    selectedCategory === "All"
      ? meals
      : meals.filter((meal) => meal.category === selectedCategory);

  const displayedMeals = showAll ? filteredMeals : filteredMeals.slice(0, 6);

  return (
    <div className="p-12">
      <div className="flex gap-3 mb-6 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              selectedCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {displayedMeals.length > 0 ? (
          displayedMeals.map((meal) => (
            <div
              key={meal._id}
              className="shadow-lg rounded-2xl overflow-hidden border border-gray-200"
            >
              <img
                src={meal.image}
                alt={meal.name}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-bold">{meal.name}</h2>
                <p className="text-gray-600 line-clamp-2">{meal.description}</p>
                <div className="flex justify-between mt-3 text-sm">
                  <span>⭐ {meal.rating || 0}</span>
                  <Link to={`/mealsDetails/${meal._id}`}>
                    {" "}
                    <button className="btn btn-outline btn-info">
                      View Details
                    </button>
                  </Link>
                  <span>❤️ {meal.likes || 0}</span>
                  <span>৳ {meal.price}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-3 text-gray-500">
            No meals found in {selectedCategory} category.
          </p>
        )}
      </div>

      {filteredMeals.length > 6 && !showAll && (
        <div className="text-center mt-6">
          <button
            onClick={() => setShowAll(true)}
            className="px-5 py-2 bg-green-600 text-white rounded-lg shadow-md"
          >
            See More
          </button>
        </div>
      )}
    </div>
  );
};

export default MealsByCategory;
