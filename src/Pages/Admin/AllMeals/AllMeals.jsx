import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const AllMeals = () => {
  const [allMeals, setAllMeals] = useState([]);
  const [sortBy, setSortBy] = useState("");

  const fetchMeals = () => {
    fetch(
      `https://final-project-server-two-zeta.vercel.app/meals?sortBy=${sortBy}`
    )
      .then((res) => res.json())
      .then((data) => setAllMeals(data));
  };

  useEffect(() => {
    fetchMeals();
  }, [sortBy]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(
          `https://final-project-server-two-zeta.vercel.app/meals/${id}`
        );
        setAllMeals(allMeals.filter((meal) => meal._id !== id));

        Swal.fire("Deleted!", "The meal has been deleted.", "success");
      } catch (err) {
        Swal.fire(
          "Error!",
          err.message || "Failed to delete the meal.",
          "error"
        );
      }
    }
  };

  return (
    <div className="px-4">
      <h1 className="text-2xl font-bold mb-6 text-center">All Meals</h1>
      <div className="grid place-items-center py-6">
        <select
          className="bg-white p-4 rounded-2xl font-bold"
          onChange={(e) => setSortBy(e.target.value)}
          value={sortBy}
        >
          <option value="">Default</option>
          <option value="likes">Sort by Likes</option>
          <option value="reviews_count">Sort by Reviews Count</option>
        </select>
      </div>
      <div>
        <table className="table-fixed w-full border-collapse border border-gray-300 space-y-3 text-center">
          <tr className="bg-gray-100 p-4 ">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Likes</th>
            <th className="border px-4 py-2">Reviews Number</th>
            <th className="border px-4 py-2">Rating</th>
            <th className="border px-4 py-2">Distributor Name</th>
            <th className="border px-4 py-2">View Details</th>
            <th className="border px-4 py-2">Update</th>
            <th className="border px-4 py-2">Delete</th>
          </tr>

          {allMeals.map((meal) => (
            <tr>
              <td className="border px-4 py-2">{meal.name}</td>
              <td className="border px-4 py-2">{meal.likes}</td>
              <td className="border px-4 py-2">{meal.reviews.length}</td>
              <td className="border px-4 py-2">{meal.rating}</td>
              <td className="border px-4 py-2">{meal.distributorName}</td>
              <td className="border px-4 py-2">
                <Link to={`/mealsDetails/${meal._id}`}>
                  {" "}
                  <button className="btn btn-outline btn-info">
                    View Details
                  </button>
                </Link>
              </td>
              <td className="border px-4 py-2">
                <button className="btn hover:bg-blue-600 hover:text-white">
                  Update
                </button>
              </td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => handleDelete(meal._id)}
                  className="btn hover:bg-red-600 hover:text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
};

export default AllMeals;
