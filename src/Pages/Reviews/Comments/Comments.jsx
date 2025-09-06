import React from "react";

const Comments = () => {
  return (
    <div className="grid place-items-center my-10">
      <fieldset className="fieldset bg-base-300 text-center p-14 rounded-3xl">
        <legend className="fieldset-legend  text-4xl">Comment Here</legend>
        <input type="text" className="input" placeholder="Your Comment" />
        <button className="btn bg-green-600 text-white my-5 ">Comment</button>
      </fieldset>
    </div>
  );
};

export default Comments;
