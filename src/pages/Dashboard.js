import React, { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

  const [stats, setStats] = useState({
    students: 0,
    subjects: 0
  });

  useEffect(() => {
    API.get("/dashboard").then(res => {
      setStats(res.data);
    });
  }, []);

  const cardStyle = {
    background: "#3498db",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "200px",
    textAlign: "center"
  };

  const containerStyle = {
    display: "flex",
    gap: "20px"
  };

  return (
    <div>

      <h1>Dashboard</h1>

      <div style={containerStyle}>

        <div style={cardStyle}>
          <h3>Total Students</h3>
          <h2>{stats.students}</h2>
        </div>

        <div style={cardStyle}>
          <h3>Total Subjects</h3>
          <h2>{stats.subjects}</h2>
        </div>

      </div>

    </div>
  );

}

export default Dashboard;