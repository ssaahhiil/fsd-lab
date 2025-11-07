import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function App() {
  // Declare a state variable "count" and a function "setCount"
  const [count, setCount] = useState(0);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
      <h2>Counter Value: {count}</h2>
      <div>
        <button onClick={() => setCount(count + 1)} style={{ margin: 5 }}>Increment</button>
        <button onClick={() => setCount(count - 1)} style={{ margin: 5 }}>Decrement</button>
        <button onClick={() => setCount(0)} style={{ margin: 5 }}>Reset</button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
export default App;