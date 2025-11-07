// ...existing code...
import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [u, setU] = useState([]);
  const [s, setS] = useState({ l: true, e: null });

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!r.ok) throw new Error(r.statusText);
        setU(await r.json());
        setS({ l: false, e: null });
      } catch (err) {
        setS({ l: false, e: err.message });
      }
    })();
  }, []);

  if (s.l) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (s.e) return <h2 style={{ textAlign: "center", color: "red" }}>Error: {s.e}</h2>;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
      <h2>Users</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {u.map(u => (
          <li key={u.id} style={{ marginBottom: 10 }}>
            <strong>{u.name}</strong> ({u.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
export default App;
// ...existing code...