const express = require("express");
const app = express();
const port = 3000;

// Middleware to parse JSON request body
app.use(express.json());

// In-memory "database"
let users = [
  { id: 1, name: "Sahil", age: 19 },
  { id: 2, name: "Alisha", age: 22 },
];

// READ: Get all users
app.get("/users", (req, res) => {
  res.json(users);
});

// READ: Get a single user by ID
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send("User not found");
  res.json(user);
});

// CREATE: Add a new user
app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// UPDATE: Update a user by ID
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send("User not found");

  user.name = req.body.name || user.name;
  user.age = req.body.age || user.age;
  res.json(user);
});

// DELETE: Remove a user by ID
app.delete("/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send("User not found");

  const deletedUser = users.splice(index, 1);
  res.json(deletedUser[0]);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
