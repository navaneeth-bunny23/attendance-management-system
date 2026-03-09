import React, { useEffect, useState } from "react";
import API from "../services/api";

function Attendance() {

  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  useEffect(() => {

    API.get("/students").then(res => {
      setStudents(res.data);
    });

    API.get("/subjects").then(res => {
      setSubjects(res.data);
    });

  }, []);

  const markAttendance = () => {

    const attendance = {
      studentId,
      subjectId,
      date,
      status
    };

    API.post("/attendance", attendance)
      .then(() => {
        alert("Attendance saved successfully");
      });

  };

  return (
    <div>

      <h2>Mark Attendance</h2>

      <div>

        <label>Student:</label>
        <br />

        <select
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        >
          <option>Select Student</option>

          {students.map(student => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}

        </select>

      </div>

      <br />

      <div>

        <label>Subject:</label>
        <br />

        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
        >
          <option>Select Subject</option>

          {subjects.map(subject => (
            <option key={subject.id} value={subject.id}>
              {subject.subjectName}
            </option>
          ))}

        </select>

      </div>

      <br />

      <div>

        <label>Date:</label>
        <br />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

      </div>

      <br />

      <div>

        <label>Status:</label>
        <br />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >

          <option>Present</option>
          <option>Absent</option>

        </select>

      </div>

      <br />

      <button onClick={markAttendance}>
        Save Attendance
      </button>

    </div>
  );

}

export default Attendance;