import React, { useEffect, useState } from "react";
import MembershipCard from "./MembershipCard";

const Membership = () => {
  const [pack, setPack] = useState([]);

  useEffect(() => {
    fetch("https://final-project-server-two-zeta.vercel.app/subscription")
      .then((res) => res.json())
      .then((data) => setPack(data));
  }, []);

  return (
    <div>
      <h1 className="font-extrabold text-5xl text-center my-7">Our Packages</h1>
      <div className="grid grid-cols-3 place-items-center mx-8">
        {pack.map((p) => (
          <MembershipCard key={p._id} p={p}></MembershipCard>
        ))}
      </div>
    </div>
  );
};

export default Membership;
