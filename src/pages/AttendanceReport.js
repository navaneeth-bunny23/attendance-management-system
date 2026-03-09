import React, { useEffect, useState } from "react";
import API from "../services/api";

function AttendanceReport() {

  const [attendanceList, setAttendanceList] = useState([]);

  useEffect(() => {

    API.get("/attendance")
      .then(res => {
        setAttendanceList(res.data);
      });

  }, []);

  return (

    <div>

      <h2>Attendance Report</h2>

      <table border="1">

        <thead>

          <tr>
            <th>ID</th>
            <th>Student ID</th>
            <th>Subject ID</th>
            <th>Date</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {attendanceList.map(att => (

            <tr key={att.id}>

              <td>{att.id}</td>
              <td>{att.studentId}</td>
              <td>{att.subjectId}</td>
              <td>{att.date}</td>
              <td>{att.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default AttendanceReport;