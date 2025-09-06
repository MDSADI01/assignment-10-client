import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../Components/AuthContext/AuthContext";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";

const RequestedMeals = () => {
  const { user } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [requestedMeals, setRequestedMeals] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { postTime: new Date().toISOString().slice(0, 16) },
  });

  // Fetch requested meals for the logged-in user
  const fetchRequestedMeals = async () => {
    try {
      const { data } = await axios.get(
        `https://final-project-server-two-zeta.vercel.app/requestedMeals?email=${user.email}`
      );
      setRequestedMeals(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRequestedMeals();
  }, []);

  // Submit requested meal
  const onSubmit = async (data) => {
    try {
      const requestedMeal = {
        ...data,
        ingredients: data.ingredients.split(",").map((i) => i.trim()),
        distributorName: user.displayName,
        distributorEmail: user.email,
        likes: 0,
        reviews_count: 0,
        status: "Pending",
      };

      await axios.post(
        "https://final-project-server-two-zeta.vercel.app/requestedMeals",
        requestedMeal
      );
      Swal.fire({
        icon: "success",
        title: "Requested",
        text: "Meal request submitted!",
      });

      setIsOpen(false); // Close modal
      reset(); // Reset form
      fetchRequestedMeals(); // Refresh table
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Could not submit request.",
      });
    }
  };

  // Cancel a requested meal
  const handleCancel = async (id) => {
    try {
      await axios.delete(
        `https://final-project-server-two-zeta.vercel.app/requestedMeals/${id}`
      );
      Swal.fire({
        icon: "success",
        title: "Cancelled",
        text: "Meal request cancelled.",
      });
      fetchRequestedMeals(); // Refresh table
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: "error", title: "Failed", text: "Could not cancel." });
    }
  };

  return (
    <div className="p-4">
      {/* Request Meal Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Request Meal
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
            <h2 className="text-xl font-bold mb-4">Request Meal</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <input
                {...register("name", { required: true })}
                placeholder="Meal Title"
                className="border p-1 w-full rounded"
              />
              {errors.name && <p className="text-red-500">Title required</p>}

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
                {...register("image", { required: true })}
                type="text"
                placeholder="Image URL"
                className="border p-1 w-full rounded"
              />
              {errors.image && (
                <p className="text-red-500">Image URL is required</p>
              )}

              <input
                {...register("postTime", { required: true })}
                type="datetime-local"
                className="border p-1 w-full rounded"
              />

              <button
                type="submit"
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Requested Meals Table */}
      <table className="table-auto w-full border mt-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Image</th>
            <th className="border p-2">Meal Title</th>
            <th className="border p-2">Likes</th>
            <th className="border p-2">Reviews Count</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Cancel</th>
          </tr>
        </thead>
        <tbody>
          {requestedMeals.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center p-2">
                No requested meals found.
              </td>
            </tr>
          )}
          {requestedMeals.map((meal) => (
            <tr key={meal._id}>
              <td className="border p-2">
                {meal.image && (
                  <img
                    src={meal.image}
                    className="w-16 h-16 object-cover rounded"
                  />
                )}
              </td>
              <td className="border p-2">{meal.name}</td>
              <td className="border p-2">{meal.likes || 0}</td>
              <td className="border p-2">{meal.reviews_count || 0}</td>
              <td className="border p-2">{meal.status || "Pending"}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleCancel(meal._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RequestedMeals;
