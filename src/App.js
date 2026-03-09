import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Attendance from "./pages/Attendance";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Subjects from "./pages/Subjects";
import AttendanceReport from "./pages/AttendanceReport";
import AttendancePercentage from "./pages/AttendancePercentage";
function App() {

  const contentStyle = {
    marginLeft: "220px",
    padding: "20px"
  };

  return (
    <Router>

      <Sidebar />

      <div style={contentStyle}>

        <Routes>

          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/attendance-report" element={<AttendanceReport />} />
          <Route path="/attendance-percentage" element={<AttendancePercentage />} />

        </Routes>

      </div>

    </Router>
  );

}

export default App;