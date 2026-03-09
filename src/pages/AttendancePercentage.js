import React, { useState } from "react";
import API from "../services/api";

function AttendancePercentage() {

  const [studentId, setStudentId] = useState("");
  const [percentage, setPercentage] = useState(null);

  const getPercentage = () => {

    API.get("/attendance/percentage/" + studentId)
      .then(res => {
        setPercentage(res.data);
      });

  };

  return (

    <div>

      <h2>Attendance Percentage</h2>

      <input
        placeholder="Enter Student ID"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      />

      <button onClick={getPercentage}>
        Check Percentage
      </button>

      {percentage !== null && (
        <h3>Attendance: {percentage}%</h3>
      )}

    </div>

  );

}

export default AttendancePercentage;