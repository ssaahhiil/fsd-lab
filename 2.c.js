import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function ButtonEvents() {
  const [message, setMessage] = useState("Click a button!");

  const handleHello = () => setMessage("Hello, Sahil! 👋");
  const handleGoodbye = () => setMessage("Goodbye, see you later! 👋");
  const handleReset = () => setMessage("Click a button!");

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
      <h2>{message}</h2>
      <div>
        <button onClick={handleHello} style={{ margin: 5 }}>Say Hello</button>
        <button onClick={handleGoodbye} style={{ margin: 5 }}>Say Goodbye</button>
        <button onClick={handleReset} style={{ margin: 5 }}>Reset</button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<ButtonEvents />);
