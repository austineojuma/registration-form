const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "Mandedongo01", // your MySQL password
  database: "university" // your database name
});

// Connect to DB
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to database.");
  }
});

// ✅ Route for registration
app.post("/register", (req, res) => {
  const { firstName, lastName, email, phone, dob, password } = req.body;

  const sql =
    "INSERT INTO learners (firstName, lastName, email, phone, dob, password) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [firstName, lastName, email, phone, dob, password], (err, result) => {
    if (err) {
      console.error("❌ Database error:", err.sqlMessage);
      return res.json({ success: false, message: "Error registering student." });
    }
    console.log("✅ Data inserted:", result);
    res.json({ success: true });
  });
});


// Handle login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Check if email exists and password matches
  const sql = "SELECT * FROM learners WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.error("Error checking login:", err);
      return res.status(500).send("Database error");
    }

    if (results.length > 0) {
      // ✅ Successful login
      res.json({ success: true, message: "Login successful" });
    } else {
      // ❌ Invalid login
      res.json({ success: false, message: "Invalid email or password" });
    }
  });
});


app.listen(PORT, () => {
  console.log(`Server running at  port: ${PORT}`);
});
