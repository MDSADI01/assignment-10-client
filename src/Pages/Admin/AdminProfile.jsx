import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Components/AuthContext/AuthContext";

const AdminProfile = () => {
  const { user } = useContext(AuthContext);

  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    if (!user || !user.email) return;
    fetch("https://final-project-server-two-zeta.vercel.app/users")
      .then((res) => res.json())
      .then((data) => {
        const userAdmin = data.find(
          (u) => u.email === user.email && u.role === "admin"
        );
        setAdmin(userAdmin);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }, [user]);

  return (
    <div>
      <h1 className="text-center py-8 font-extrabold text-5xl">
        Admin Profile
      </h1>
      <div className="mx-10 font-bold text-xl">
        <img className="w-40 h-40 rounded-full mb-5" src={admin?.photoURL} />
        <p>Name : {admin?.name}</p>
        <p>Email : {admin?.email}</p>
        <p>Badge : {admin?.badge}</p>
      </div>
    </div>
  );
};

export default AdminProfile;
