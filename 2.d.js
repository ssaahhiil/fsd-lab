import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [user, setUser] = useState("");
  const [showForm, setShowForm] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value.trim();
    if (name) setUser(name);
    setShowForm(false);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: 40 }}>
      {!user && !showForm && <button onClick={() => setShowForm(true)}>Login</button>}

      {showForm && !user && (
        <form onSubmit={submit} style={{ marginTop: 20 }}>
          <input name="name" placeholder="Enter Name" required />
          <input name="pwd" type="password" placeholder="Password" required style={{ marginLeft: 8 }} />
          <button type="submit" style={{ marginLeft: 8 }}>Login</button>
        </form>
      )}

      {user && (
        <>
          <h2>Welcome back, {user}! 🎉</h2>
          <button onClick={() => setUser("")} style={{ marginTop: 20 }}>Logout</button>
        </>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

export default App;