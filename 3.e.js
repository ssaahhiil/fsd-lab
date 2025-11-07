import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  const students = [
    { id: 1, name: "Sahil", age: 19 },
    { id: 2, name: "Alisha", age: 22 },
    { id: 3, name: "Arfa", age: 15 },
    { id: 4, name: "Rahul", age: 21 },
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
      <h2>Students List</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {students.map((student) => (
          <li key={student.id} style={{ marginBottom: 10, border: "1px solid #ccc", padding: 10 }}>
            <strong>Name:</strong> {student.name} <br />
            <strong>Age:</strong> {student.age}
          </li>
        ))}
      </ul>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

export default App;