import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/user")
      .then((res) => res.json())
      .then(setData)
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  if (!data) return <div className="p-4">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2 className="mb-3">Welcome, {data.name}</h2>
      <p><strong>Referral Code:</strong> {data.referralCode}</p>
      <p>
          <strong>Total Donations:</strong>
          <span className="text-success fw-bold ms-2 display-6">₹{data.donations}</span>
      </p>


      <h4 className="mt-4">Rewards</h4>
      <ul className="list-group">
        {data.rewards.map((reward, index) => (
          <li key={index} className="list-group-item">
            {reward}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
