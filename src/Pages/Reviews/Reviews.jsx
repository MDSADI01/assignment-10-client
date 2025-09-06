import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const Reviews = ({ id, user }) => {
  const [reviews, setReviews] = useState([]);
  const [commentBoxVisible, setCommentBoxVisible] = useState(false);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(
      `https://final-project-server-two-zeta.vercel.app/meals/${id}/reviews`
    )
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("Failed to fetch reviews:", err));
  }, [id]);



  const toggleCommentBox = () => {
    if (!user) return; // silently do nothing if not logged in
    setCommentBoxVisible(!commentBoxVisible);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim() === "") return;

    setLoading(true);
    axios
      .post(
        `https://final-project-server-two-zeta.vercel.app/meals/${id}/reviews`,
        {
          user: user.email || user.name || "Anonymous",
          comment: comment.trim(),
          date: new Date().toISOString(),
        }
      )
      .then(() => {
        setReviews((prev) => [
          ...prev,
          {
            user: user.email || user.name || "Anonymous",
            comment: comment.trim(),
            date: new Date().toISOString(),
          },
        ]);
        setComment("");
        setCommentBoxVisible(false);
      })
      .catch((error) => {
        console.error("Failed to submit comment:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div>
      <div className="bg-base-300 mx-8 p-4 rounded-2xl">
        {reviews.map((review, index) => (
          <li className="mx-14 font-bold" key={index}>
            <p>User : {review.user}</p>
            <p>Comment : {review.comment}</p>
            <p>Time : {new Date(review.date).toLocaleDateString()}</p>
          </li>
        ))}
      </div>
      <div className="mx-auto grid place-items-center my-5">
        <button className="btn btn-accent" onClick={toggleCommentBox}>
          {commentBoxVisible ? "Cancel" : "Add Comment"}
        </button>
      </div>

      {commentBoxVisible && (
        <form
          className="max-w-md mx-auto p-4 bg-base-200 rounded-lg"
          onSubmit={handleSubmit}
        >
          <textarea
            className="input w-full p-3 rounded"
            placeholder="Your Comment"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            className="btn bg-green-600 text-white mt-4"
            disabled={loading || comment.trim() === ""}
          >
            {loading ? "Submitting..." : "Submit Comment"}
          </button>
        </form>
      )}
    </div>
  );
};

export default Reviews;
