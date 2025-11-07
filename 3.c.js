import React from "react";
import ReactDOM from "react-dom/client";

// Child Component
function Child({ name, age }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
      <h3>Child Component</h3>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

// Parent Component
function Parent() {
  const user = {
    name: "Sahil",
    age: 19,
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
      <h2>Parent Component</h2>
      {/* Passing data to Child using props */}
      <Child name={user.name} age={user.age} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Parent />);
export default Parent;