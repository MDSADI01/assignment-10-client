import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const AllReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Fetch all reviews from backend
    const fetchReviews = async () => {
      try {
        const res = await axios.get(
          "https://final-project-server-two-zeta.vercel.app/reviews"
        );
        setReviews(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchReviews();
  }, []);

  const handleDelete = async (mealId, index) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        await axios.delete(
          `https://final-project-server-two-zeta.vercel.app/meals/${mealId}/reviews/${index}`
        );

        setReviews((prev) => prev.filter((_, idx) => idx !== index));

        Swal.fire("Deleted!", "Review has been deleted.", "success");
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error!", "Failed to delete review.", "error");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">All Reviews</h2>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Meal Name</th>
            <th className="border px-4 py-2">User</th>
            <th className="border px-4 py-2">Comment</th>
            <th className="border px-4 py-2">Delete Review</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review, idx) => (
            <tr key={idx} className="text-center">
              <td className="border px-4 py-2">{review.mealName}</td>
              <td className="border px-4 py-2">{review.user}</td>
              <td className="border px-4 py-2">{review.comment}</td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => handleDelete(review.mealId, idx)}
                  className="btn hover:bg-red-600 hover:text-white"
                >
                  Delete Review
                </button>
              </td>
            </tr>
          ))}
          {reviews.length === 0 && (
            <tr>
              <td colSpan="5" className="border px-4 py-2 text-center">
                No reviews found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllReviews;
