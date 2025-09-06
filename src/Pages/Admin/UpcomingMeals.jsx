import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../Components/AuthContext/AuthContext";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";

const UpcomingMeals = () => {
  const { user } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [upcomingMeals, setUpcomingMeals] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { postTime: new Date().toISOString().slice(0, 16) },
  });

  // Fetch upcoming meals
  const fetchUpcomingMeals = async () => {
    try {
      const { data } = await axios.get(
        "https://final-project-server-two-zeta.vercel.app/upcomingMeals"
      );
      // Sort by likes descending
      setUpcomingMeals(data.sort((a, b) => b.likes - a.likes));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUpcomingMeals();
  }, []);

  // Add upcoming meal
  const onSubmit = async (data) => {
    try {
      const newMeal = {
        ...data,
        ingredients: data.ingredients.split(",").map((i) => i.trim()),
        distributorName: user.displayName,
        distributorEmail: user.email,
        likes: 0,
        reviews_count: 0,
        status: "Pending",
      };

      await axios.post(
        "https://final-project-server-two-zeta.vercel.app/upcomingMeals",
        newMeal
      );
      Swal.fire({
        icon: "success",
        title: "Added",
        text: "Upcoming meal added!",
      });
      setIsOpen(false);
      reset();
      fetchUpcomingMeals();
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Could not add meal.",
      });
    }
  };

  // Publish meal function
  const handlePublish = async (id) => {
    try {
      await axios.post(
        `https://final-project-server-two-zeta.vercel.app/upcomingMeals/publish/${id}`
      );
      Swal.fire({
        icon: "success",
        title: "Published",
        text: "Meal published to all meals!",
      });
      fetchUpcomingMeals();
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Could not publish meal.",
      });
    }
  };

  return (
    <div className="p-4">
      {/* Add Upcoming Meal Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Add Upcoming Meal
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96 relative">
            <button
              className="absolute top-2 right-2"
              onClick={() => setIsOpen(false)}
            >
              X
            </button>
            <h2 className="text-xl font-bold mb-4">Add Upcoming Meal</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <input
                {...register("name", { required: true })}
                placeholder="Meal Title"
                className="border p-1 w-full rounded"
              />
              {errors.name && <p className="text-red-500">Title required</p>}

              <input
                {...register("image", { required: true })}
                placeholder="Image URL"
                className="border p-1 w-full rounded"
              />
              {errors.image && <p className="text-red-500">Image required</p>}

              <select
                {...register("category", { required: true })}
                className="border p-1 w-full rounded"
              >
                <option value="">Select Category</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>
              {errors.category && (
                <p className="text-red-500">Category required</p>
              )}

              <textarea
                {...register("ingredients", { required: true })}
                placeholder="Ingredients (comma separated)"
                className="border p-1 w-full rounded"
              />
              {errors.ingredients && (
                <p className="text-red-500">Ingredients required</p>
              )}

              <textarea
                {...register("description", { required: true })}
                placeholder="Description"
                className="border p-1 w-full rounded"
              />
              {errors.description && (
                <p className="text-red-500">Description required</p>
              )}

              <input
                {...register("price", { required: true, valueAsNumber: true })}
                type="number"
                placeholder="Price"
                className="border p-1 w-full rounded"
              />
              {errors.price && <p className="text-red-500">Price required</p>}

              <input
                {...register("postTime", { required: true })}
                type="datetime-local"
                className="border p-1 w-full rounded"
              />

              <button
                type="submit"
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Upcoming Meals Table */}
      <table className="table-auto w-full border mt-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Meal Title</th>
            <th className="border p-2">Likes</th>
            <th className="border p-2">Reviews Count</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Publish</th>
          </tr>
        </thead>
        <tbody>
          {upcomingMeals.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center p-2">
                No upcoming meals found.
              </td>
            </tr>
          )}
          {upcomingMeals.map((meal) => (
            <tr key={meal._id}>
              <td className="border p-2">{meal.name}</td>
              <td className="border p-2">{meal.likes || 0}</td>
              <td className="border p-2">{meal.reviews_count || 0}</td>
              <td className="border p-2">{meal.status || "Pending"}</td>
              <td className="border p-2">
                <button
                  onClick={() => handlePublish(meal._id)}
                  className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                >
                  Publish
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UpcomingMeals;
