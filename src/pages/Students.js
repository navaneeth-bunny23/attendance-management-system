import React, { useEffect, useState } from "react";
import API from "../services/api";

function Students() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rollNumber, setRollNumber] = useState("");

  const [editingId, setEditingId] = useState(null);

  const loadStudents = () => {
    API.get("/students").then(res => {
      setStudents(res.data);
    });
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = () => {

    const student = { name, email, rollNumber };

    API.post("/students", student).then(() => {
      setName("");
      setEmail("");
      setRollNumber("");
      loadStudents();
    });
  };

  const deleteStudent = (id) => {
    API.delete("/students/" + id).then(() => {
      loadStudents();
    });
  };

  const editStudent = (student) => {

    setEditingId(student.id);
    setName(student.name);
    setEmail(student.email);
    setRollNumber(student.rollNumber);

  };

  const updateStudent = () => {

    const student = { name, email, rollNumber };

    API.put("/students/" + editingId, student).then(() => {

      setEditingId(null);
      setName("");
      setEmail("");
      setRollNumber("");

      loadStudents();

    });

  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>{editingId ? "Edit Student" : "Add Student"}</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Roll Number"
        value={rollNumber}
        onChange={(e) => setRollNumber(e.target.value)}
      />

      <br /><br />

      {editingId ? (
        <button onClick={updateStudent}>Update Student</button>
      ) : (
        <button onClick={addStudent}>Add Student</button>
      )}

      <hr />

      <h2>Students List</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Roll</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map(student => (
            <tr key={student.id}>

              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.rollNumber}</td>

              <td>

                <button onClick={() => editStudent(student)}>
                  Edit
                </button>

                {" "}

                <button onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Students;