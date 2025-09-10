import React from "react";

function App() {
  // Array of students
  const students = ["Lakshmi", "Ramya", "manasa", "yamini", "niharika"];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1> Render Student List using map()</h1>

      <ul style={{ listStyle: "none", padding: 0, fontSize: "18px" }}>
        {students.map((student, index) => (
          <li
            key={index} 
            style={{
              margin: "10px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              width: "200px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
             {student}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
