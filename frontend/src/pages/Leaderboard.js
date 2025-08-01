import React, { useEffect, useState } from "react";

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/leaderboard")
      .then((res) => res.json())
      .then(setLeaders)
      .catch((err) => console.error("Error fetching leaderboard:", err));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Top Interns – Leaderboard</h2>
      <table className="table table-bordered table-hover">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Intern Name</th>
            <th>Total Donations (₹)</th>
          </tr>
        </thead>
        <tbody>
          {leaders.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.donations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;
