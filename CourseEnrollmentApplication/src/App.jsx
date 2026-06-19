// App.jsx
import React, { useState } from 'react';

function App() {
  const [eData, setEData] = useState({
    stuName: "",
    courseName: "",
    enrollmentCount: 0
  });

  const chngHandler = (e) => {
    const { name, value } = e.target;

    setEData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const enrollStuHandler = () => {

    // Validation
    if (
      eData.stuName.trim() === "" ||
      eData.courseName.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    // Update count and clear inputs
    setEData(prev => ({
      stuName: "",
      courseName: "",
      enrollmentCount: prev.enrollmentCount + 1
    }));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Summer Term Course Enrollment</h2>

      <input
        type="text"
        name="stuName"
        placeholder="Enter student name"
        value={eData.stuName}
        onChange={chngHandler}
      />

      <br /><br />

      <input
        type="text"
        name="courseName"
        placeholder="Enter course name"
        value={eData.courseName}
        onChange={chngHandler}
      />

      <br /><br />

      <button onClick={enrollStuHandler}>
        Enroll Now
      </button>

      <br /><br />

      <p>
        <strong>Student:</strong> {eData.stuName || "---"}
      </p>

      <p>
        <strong>Course:</strong> {eData.courseName || "---"}
      </p>

      <p>
        <strong>Total Enrollments:</strong> {eData.enrollmentCount}
      </p>
    </div>
  );
}

export default App;