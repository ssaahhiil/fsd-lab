// Import Express
const express = require("express");
const app = express();
const port = 3000;

// Define route for "/"
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

// Export the Express app
module.exports = app;