import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Components/AuthContext/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";

const MyReviews = () => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [editing, setEditing] = useState(null); // track review being edited
  const [newComment, setNewComment] = useState("");

  const fetchReviews = async () => {
    if (!user?.email) return;
    const res = await axios.get(
      `https://final-project-server-two-zeta.vercel.app/myReviews?email=${user.email}`
    );
    setReviews(res.data);
  };

  useEffect(() => {
    fetchReviews();
  }, [user]);

  // Delete review
  const handleDelete = async (mealId, index) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This review will be deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(
          `https://final-project-server-two-zeta.vercel.app/myReviews/${mealId}/${index}`
        );
        Swal.fire("Deleted!", "Your review has been deleted.", "success");
        fetchReviews();
      }
    });
  };

  // Edit review
  const handleEdit = async (mealId, index) => {
    try {
      await axios.patch(
        `https://final-project-server-two-zeta.vercel.app/myReviews/${mealId}/${index}`,
        {
          comment: newComment,
        }
      );
      Swal.fire("Updated!", "Your review has been updated.", "success");
      setEditing(null);
      setNewComment("");
      fetchReviews();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Reviews</h2>

      {reviews.length === 0 ? (
        <p className="text-gray-500">No reviews found.</p>
      ) : (
        <table className="w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Meal</th>
              <th className="p-2 text-left">Review</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-2">{r.mealName}</td>
                <td className="p-2">
                  {editing === idx ? (
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="border p-1 rounded"
                    />
                  ) : (
                    r.comment
                  )}
                </td>
                <td className="p-2">{new Date(r.date).toLocaleDateString()}</td>
                <td className="p-2 flex gap-2">
                  {editing === idx ? (
                    <button
                      onClick={() => handleEdit(r.mealId, idx)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditing(idx);
                        setNewComment(r.comment);
                      }}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(r.mealId, idx)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyReviews;
