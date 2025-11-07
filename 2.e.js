import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  const name = "Sahil";
  const subject = "Full Stack Development";
  const college = "JNTUA CEA, Anantapur";

  // Using template literal (string literal)
  const message = `Hello, my name is ${name}. 
I am learning ${subject} in ${college}.`;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
      <h2>String Literals Example</h2>
      <p>{message}</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
