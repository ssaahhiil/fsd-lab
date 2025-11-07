const express = require("express");
const mysql = require("mysql2");
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// MySQL database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "password", // your MySQL password
  database: "testdb"  // your database name
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

// Test Route
app.get("/", (req, res) => {
  res.send("Express & MySQL Connection Successful!");
});

// Get all users from MySQL table
app.get("/users", (req, res) => {
  const query = "SELECT * FROM users"; // Assuming 'users' table exists
  db.query(query, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
