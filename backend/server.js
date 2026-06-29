console.log("SERVER FILE LOADED");

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());

// Make uploads folder public
app.use("/uploads", express.static("uploads"));

// ==========================
// Multer Storage
// ==========================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ==========================
// MySQL Connection
// ==========================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Aryan@2025",
  database: "cloudcv",
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed!");
    console.log(err);
  } else {
    console.log("MySQL Connected Successfully!");
  }
});

// ==========================
// Home Route
// ==========================
app.get("/", (req, res) => {
  res.json({
    message: "CloudCV Backend Running Successfully 🚀",
  });
});

// Test Route
app.get("/test", (req, res) => {
  res.json({
    message: "ARYAN TEST 123",
  });
});

// Hello Route
app.get("/hello", (req, res) => {
  res.send("Hello Aryan");
});

// Debug Route
app.get("/abc123", (req, res) => {
  res.send("ABC123 WORKING");
});

// ==========================
// Upload Resume
// ==========================
app.post("/upload", upload.single("resume"), (req, res) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);

  const { name, email, skills } = req.body;
  const resume = req.file ? req.file.filename : null;

  const sql =
    "INSERT INTO candidates (name, email, skills, resume) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, skills, resume], (err, result) => {
    if (err) {
      console.log("DATABASE ERROR:", err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json({
      message: "Candidate Saved Successfully ✅",
    });
  });
});

// ==========================
// Get All Candidates
// ==========================
app.get("/candidates", (req, res) => {
  const sql = "SELECT * FROM candidates";

  db.query(sql, (err, results) => {
    if (err) {
      console.log("DATABASE ERROR:", err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(results);
  });
});

// ==========================
// Update Candidate
// ==========================
app.put("/candidate/:id", (req, res) => {
  console.log("UPDATE ROUTE HIT");
  console.log(req.body);

  const id = req.params.id;
  const { name, email, skills } = req.body;

  const sql =
    "UPDATE candidates SET name = ?, email = ?, skills = ? WHERE id = ?";

  db.query(sql, [name, email, skills, id], (err, result) => {
    if (err) {
      console.log("UPDATE ERROR:", err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    console.log("Rows Updated:", result.affectedRows);

    res.json({
      message: "Candidate Updated Successfully ✅",
    });
  });
});

// ==========================
// Delete Candidate
// ==========================
app.delete("/candidate/:id", (req, res) => {
  const id = req.params.id;

  console.log("Delete Request Received");
  console.log("Candidate ID:", id);

  const sql = "DELETE FROM candidates WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log("DELETE ERROR:", err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    console.log("Rows Deleted:", result.affectedRows);

    res.json({
      message: "Candidate Deleted Successfully ✅",
    });
  });
});

// ==========================
// Start Server
// ==========================
app.listen(5000, () => {
  console.log("ARYAN BACKEND VERSION 999");
});