import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Components/AuthContext/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext); // get logged-in user
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return; // only fetch if user exists

    fetch("https://final-project-server-two-zeta.vercel.app/users")
      .then((res) => res.json())
      .then((data) => {
        const currentUser = data.find((u) => u.email === user.email);
        setUsers(currentUser ? [currentUser] : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, [user]); // run when user changes

  if (!user) {
    return <p>Please log in to view the dashboard.</p>;
  }

  if (loading) {
    return <p>Loading users...</p>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">User</h1>
      <div className="flex items-center">
        <div className="ml-20">
          <img className="rounded-full" src={user.photoURL} />
        </div>
        <div>
          {users.length === 0 ? (
            <p>No users found.</p>
          ) : (
            <div className="font-bold ml-20 text-2xl">
              <p>User Name : {users[0].name}</p>
              <p>User Email : {users[0].email}</p>
              <p>User Badge : {users[0].badge}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
