import axios from "axios";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../Components/AuthContext/AuthContext";
import Swal from "sweetalert2";

const AddMeal = () => {
  const { user } = useContext(AuthContext); // Logged-in admin
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      postTime: new Date().toISOString().slice(0, 16),
    },
  });

  const onSubmit = async (data) => {
    if (!data.image[0]) {
      Swal.fire({
        icon: "warning",
        title: "No image",
        text: "Please select an image.",
      });
      return;
    }

    try {
      setLoading(true);
      // Upload image to ImageBB
      const formData = new FormData();
      formData.append("image", data.image[0]);
      const imgbbKey = import.meta.env.VITE_IMGBB_KEY; // replace with your key

      const imgbbRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${imgbbKey}`,
        formData
      );

      const imageUrl = imgbbRes.data.data.url;

      // Prepare meal object
      const newMeal = {
        name: data.name,
        category: data.category,
        image: imageUrl,
        ingredients: data.ingredients.split(",").map((i) => i.trim()),
        description: data.description,
        price: data.price,
        postTime: new Date(data.postTime), // ensure it's Date
        distributorName: user.displayName,
        distributorEmail: user.email,
      };

      // Send to backend
      await axios.post(
        "https://final-project-server-two-zeta.vercel.app/meals",
        newMeal,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Meal Added",
        text: "Meal added successfully!",
        timer: 2000,
        showConfirmButton: false,
      });
      reset();
      setImagePreview(null);
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Failed to add meal.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  return (
    <div>
      <div>
        <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
          <h2 className="text-2xl font-bold mb-6 text-center">Add Meal</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block font-bold mb-1">Title</label>
              <input
                {...register("name", { required: true })}
                type="text"
                className="border p-2 w-full rounded"
              />
              {errors.title && (
                <p className="text-red-500">Title is required</p>
              )}
            </div>

            <div>
              <label className="block font-bold mb-1">Category</label>
              <select
                {...register("category", { required: true })}
                className="border p-2 w-full rounded"
              >
                <option value="">Select Category</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>

              {errors.category && (
                <p className="text-red-500">Category is required</p>
              )}
            </div>

            <div>
              <label className="block font-bold mb-1">Image</label>
              <input
                {...register("image", { required: true })}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="border p-2 w-full rounded"
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-32 h-32 mt-2 object-cover rounded"
                />
              )}
              {errors.image && (
                <p className="text-red-500">Image is required</p>
              )}
            </div>

            <div>
              <label className="block font-bold mb-1">Ingredients</label>
              <textarea
                {...register("ingredients", { required: true })}
                className="border p-2 w-full rounded"
              />
              {errors.ingredients && (
                <p className="text-red-500">Ingredients required</p>
              )}
            </div>

            <div>
              <label className="block font-bold mb-1">Description</label>
              <textarea
                {...register("description", { required: true })}
                className="border p-2 w-full rounded"
              />
              {errors.description && (
                <p className="text-red-500">Description required</p>
              )}
            </div>

            <div>
              <label className="block font-bold mb-1">Price</label>
              <input
                {...register("price", { required: true, valueAsNumber: true })}
                type="number"
                className="border p-2 w-full rounded"
              />
              {errors.price && <p className="text-red-500">Price required</p>}
            </div>

            <div>
              <label className="block font-bold mb-1">Post Time</label>
              <input
                {...register("postTime", { required: true })}
                type="datetime-local"
                className="border p-2 w-full rounded"
              />
            </div>

            <div>
              <label className="block font-bold mb-1">Distributor Name</label>
              <input
                type="text"
                value={user.displayName}
                readOnly
                className="border p-2 w-full rounded bg-gray-100"
              />
            </div>

            <div>
              <label className="block font-bold mb-1">Distributor Email</label>
              <input
                type="email"
                value={user.email}
                readOnly
                className="border p-2 w-full rounded bg-gray-100"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Add Meal
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMeal;
