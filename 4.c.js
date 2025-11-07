const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  // Send JavaScript that prints to browser console
  res.send(`
    <html>
      <head><title>Hello World Console</title></head>
      <body>
        <h1>Check your browser console!</h1>
        <script>
          console.log("Hello World");
          alert("Hello World printed in console too!");
        </script>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
