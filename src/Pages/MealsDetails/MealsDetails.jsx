import React, { useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { FaRegStar } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { AiOutlineLike } from "react-icons/ai";
import { AuthContext } from "../../Components/AuthContext/AuthContext";
import Reviews from "../Reviews/Reviews";
import toast from "react-hot-toast";

const MealsDetails = () => {
  const mealDetails = useLoaderData();
  const {
    image,
    name,
    distributorName,
    description,
    ingredients,
    postTime,
    rating,
    likes: initialLikes,
    _id,
    price,
    category,
    reviews,
  } = mealDetails;

  const formattedPostTime = postTime.split("T")[0];
  const { user } = useContext(AuthContext);

  const [likes, setLikes] = useState(initialLikes || 0);
  const [likesArray, setLikesArray] = useState([]); // store emails of users who liked
  const [loading, setLoading] = useState(false);

  // Fetch likes info on component mount
  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const res = await fetch(
          `https://final-project-server-two-zeta.vercel.app/meals/${_id}/likes`
        );
        const data = await res.json();
        setLikes(data.likes || 0);
        setLikesArray(data.likesArray || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLikes();
  }, [_id]);

  const handleLike = async () => {
    if (!user) {
      toast.error("Please log in to like");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `https://final-project-server-two-zeta.vercel.app/meals/${_id}/likes`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }), // send user email to toggle like
        }
      );

      if (!res.ok) throw new Error("Failed to update like");

      const data = await res.json();
      setLikes(data.likes);
      setLikesArray((prev) =>
        data.likedByUser
          ? [...prev, user.email]
          : prev.filter((e) => e !== user.email)
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const userLiked = user && likesArray.includes(user.email);

  return (
    <div>
      <div className="hero bg-base-100 py-10 my-12">
        <div className="hero-content flex-col lg:grid lg:grid-cols-9">
          <div className="lg:col-span-2 flex justify-center">
            <img src={image} className="w-65 h-65 rounded-lg shadow-2xl" />
          </div>
          <div className="lg:col-span-7 ml-24 space-y-3">
            <h1 className="text-xl font-bold">{name}</h1>
            <p className="font-bold">Distributor: {distributorName}</p>
            <div className="space-x-2 font-bold">
              Ingredients:{" "}
              {ingredients.map((i, index) => (
                <div key={index} className="badge badge-soft badge-accent">
                  {i}
                </div>
              ))}
            </div>
            <p className="font-bold">Posted On: {formattedPostTime}</p>
            <p className="font-bold flex items-center gap-3">
              <FaRegStar /> {rating}
            </p>
            <p className="font-bold flex items-center gap-3">
              <FaBangladeshiTakaSign /> {price}
            </p>
            <p className="font-bold">Category: {category}</p>
            <p className="font-bold">Description: {description}</p>

            {/* Like button */}
            <button
              className={`flex items-center gap-2 px-4 py-2 rounded ${
                userLiked ? "bg-blue-500 text-white" : "bg-white text-black"
              } border border-gray-300 hover:bg-blue-500`}
              onClick={handleLike}
              disabled={loading}
            >
              <AiOutlineLike />
              {likes} {loading && <span>(updating...)</span>}
            </button>
          </div>
        </div>
      </div>

      <div>
        <h1 className="font-bold text-center text-3xl my-10">
          Reviews: {reviews.length}
        </h1>
        <Reviews id={_id} user={user} />
      </div>
    </div>
  );
};

export default MealsDetails;
