import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../AuthContext/AuthContext";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  useEffect(() => {
    if (!user) return; // only fetch if user exists

    fetch("https://final-project-server-two-zeta.vercel.app/users")
      .then((res) => res.json())
      .then((data) => {
        const currentUser = data.find((u) => u.email === user.email);
        setUsers(currentUser ? [currentUser] : []);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }, [user]); // run when user changes

  const navigate = useNavigate();

  const handleLogOut = () => {
    logOut().then(() => {
      navigate("/login");
    });
  };
  return (
    <div className="navbar shadow-sm ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li className="font-bold text-xl">
              <NavLink to="/">Home</NavLink>
            </li>

            <li className="font-bold text-xl">
              <NavLink to="/meals"> Meals</NavLink>
            </li>
            <li className="font-bold text-xl">
              <NavLink to="/mealsUpcoming">Upcoming Meals</NavLink>
            </li>
          </ul>
        </div>
        <img
          src="https://i.postimg.cc/RhHbw6Z4/755789df68b833eb30c7729793475720.jpg"
          className="w-12 h-12 p-1 rounded-full"
        />
        <a className="btn btn-ghost font-bold hidden lg:block">
          KABI KAZI NAZRUL ISLAM HALL
        </a>
      </div>
      <div className="navbar-center lg:ml-40 hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li className="font-bold text-xl">
            <NavLink to="/">Home</NavLink>
          </li>

          <li className="font-bold text-xl">
            <NavLink to="/meals"> Meals</NavLink>
          </li>
          <li className="font-bold text-xl">
            <NavLink to="/mealsUpcoming">Upcoming Meals</NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <>
            <div className="dropdown dropdown-end mr-2">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img src={user?.photoURL} />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3  p-2 shadow"
              >
                <li>
                  <p className="font-bold">{user?.displayName}</p>
                </li>
                <li>
                  {users[0]?.role === "admin" ? (
                    <NavLink to="/admin">
                      <button>Admin</button>
                    </NavLink>
                  ) : (
                    <NavLink to="/dashboardLayout">
                      <button>Dashboard</button>
                    </NavLink>
                  )}
                </li>

                <li>
                  <a>Settings</a>
                </li>
                <li>
                  <button
                    onClick={handleLogOut}
                    className="btn p-4 hover:bg-blue-500 hover:text-white"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          ""
        )}
      </div>

      <div>
        <button className="btn btn-ghost btn-circle mr-2">
          <div className="indicator">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />{" "}
            </svg>
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>
      </div>

      {user ? (
        ""
      ) : (
        <>
          <div className="ml-5 w-40">
            <Link to="/joinUs">
              <button className="btn p-4 hover:bg-blue-500 hover:text-white">
                Join Us
              </button>
            </Link>
          </div>
          <div className="ml-5 w-40">
            <Link to="/login">
              <button className="btn p-4 hover:bg-green-500 hover:text-white">
                Login
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Navbar;
