import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {

  const style = {
    width: "200px",
    height: "100vh",
    background: "#2c3e50",
    color: "white",
    padding: "20px",
    position: "fixed"
  };

  const linkStyle = {
    display: "block",
    color: "white",
    textDecoration: "none",
    margin: "10px 0"
  };

  return (
    <div style={style}>
      <h3>Attendance</h3>

      <Link style={linkStyle} to="/">Dashboard</Link>
      <Link style={linkStyle} to="/students">Students</Link>
      <Link style={linkStyle} to="/subjects">Subjects</Link>
      <Link style={linkStyle} to="/attendance">Attendance</Link>
        <Link style={linkStyle} to="/attendance-report">Attendance Report</Link>
        <Link style={linkStyle} to="/attendance-percentage">Attendance %</Link>
    </div>
  );

}

export default Sidebar;