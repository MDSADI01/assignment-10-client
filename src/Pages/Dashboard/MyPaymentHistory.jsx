import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Components/AuthContext/AuthContext";

const MyPaymentHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(
          `https://final-project-server-two-zeta.vercel.app/payments/${user.email}`
        )
        .then((res) => {
          setHistory(res.data);
          setError("");
        })
        .catch((err) => {
          setError(err.response?.data?.message || "Error fetching history");
        })
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Payment History</h2>
      {history.length === 0 ? (
        <p>No payment history found.</p>
      ) : (
        <table className="table-auto w-full border text-center">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">Package</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {history.map((p, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-2">{p.badge}</td>
                <td className="p-2">৳{p.amount}</td>
                <td className="p-2">
                  {" "}
                  {new Date(p.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyPaymentHistory;
