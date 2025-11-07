const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// MySQL connection configuration
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'MyProjectDB'
});

// Connect to MySQL
db.connect(err => {
  if (err) {
    console.error('Connection error: ', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Simple API endpoint to fetch all users
app.get('/users', (req, res) => {
  db.query('SELECT * FROM Users', (err, results) => {
    if (err) {
      res.status(500).send('Database query error');
      return;
    }
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});
