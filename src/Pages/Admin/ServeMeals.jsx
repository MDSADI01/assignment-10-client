import React, { useEffect, useState } from "react";
import axios from "axios";

const ServeMeals = () => {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");

  const fetchMeals = async () => {
    const res = await axios.get(
      `https://final-project-server-two-zeta.vercel.app/requestedMeals?search=${search}`
    );
    setMeals(res.data);
  };

  useEffect(() => {
    fetchMeals();
  }, [search]);

  const handleServe = async (id) => {
    await axios.patch(
      `https://final-project-server-two-zeta.vercel.app/requestedMeals/serve/${id}`
    );
    fetchMeals();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Serve Meals</h2>

      <input
        type="text"
        placeholder="Search by user email or name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 mb-4 w-full rounded"
      />

      <table className="w-full border text-center">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Meal Title</th>
            <th className="p-2 border">User Email</th>
            <th className="p-2 border">User Name</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {meals.map((meal) => (
            <tr key={meal._id} className="border-t">
              <td className="p-2 border">{meal.name}</td>
              <td className="p-2 border">{meal.distributorEmail}</td>
              <td className="p-2 border">{meal.distributorName}</td>
              <td className="p-2 border">{meal.status}</td>
              <td className="p-2 border">
                {meal.status !== "delivered" && (
                  <button
                    onClick={() => handleServe(meal._id)}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                  >
                    Serve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ServeMeals;
