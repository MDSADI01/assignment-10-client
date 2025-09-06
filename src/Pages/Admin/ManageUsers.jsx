import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

const ManageUsers = () => {
  const [user, setUser] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      `https://final-project-server-two-zeta.vercel.app/users/noAdmin?search=${search}`
    )
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, [search]);

  const handleMakeAdmin = async (userId, userName) => {
    // Show confirmation alert
    const result = await Swal.fire({
      title: `Make ${userName} an Admin?`,
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, make admin!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      // Send PATCH request to backend
      await fetch(
        `https://final-project-server-two-zeta.vercel.app/users/makeAdmin/${userId}`,
        {
          method: "PATCH",
        }
      );

      // Update local state immediately
      setUser((prevUsers) => prevUsers.filter((u) => u._id !== userId));

      // Show success message
      Swal.fire("Success!", `${userName} is now an Admin.`, "success");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto mt-10 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Manage Users</h2>
      <div className="mb-4 text-center">
        <input
          type="text"
          placeholder="Search by name or email"
          className="border p-2 rounded w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Image</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Role</th>
            <th className="border px-4 py-2">Badge</th>
            <th className="border px-4 py-2">Make Admin</th>
          </tr>
        </thead>
        <tbody>
          {user?.map((u) => (
            <tr key={u._id}>
              <td className="border px-4 py-2">
                <img
                  src={u.photoURL}
                  className="w-12 h-12 rounded-full object-cover"
                />
              </td>
              <td className="border px-4 py-2">{u.name}</td>
              <td className="border px-4 py-2">{u.email}</td>
              <td className="border px-4 py-2">{u.role}</td>
              <td className="border px-4 py-2">
                <span
                  className={`px-2 py-1 rounded-full ${
                    u.badge === "gold"
                      ? "bg-yellow-200 text-yellow-800"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {u.badge || "Bronze"}
                </span>
              </td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => handleMakeAdmin(u._id, u.name)}
                  className="btn btn-soft btn-accent"
                >
                  Make Admin
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
