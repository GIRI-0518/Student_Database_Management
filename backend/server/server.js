require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* ============================= */
/*           ROUTES              */
/* ============================= */

// GET STUDENTS (WITH SEARCH)
app.get("/api/students", (req, res) => {
  const search = req.query.search;

  let sql = "SELECT * FROM students";
  let values = [];

  if (search) {
    sql += " WHERE full_name LIKE ? OR email LIKE ? OR course LIKE ?";
    values = [`%${search}%`, `%${search}%`, `%${search}%`];
  }

  db.query(sql, values, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ADD STUDENT
app.post("/api/students", (req, res) => {
  const { full_name, email, course } = req.body;

  const sql =
    "INSERT INTO students (full_name, email, course) VALUES (?, ?, ?)";

  db.query(sql, [full_name, email, course], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student added successfully" });
  });
});

// UPDATE STUDENT
app.put("/api/students/:id", (req, res) => {
  const id = req.params.id;
  const { full_name, email, course } = req.body;

  const sql =
    "UPDATE students SET full_name = ?, email = ?, course = ? WHERE id = ?";

  db.query(sql, [full_name, email, course, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student updated successfully" });
  });
});

// DELETE STUDENT
app.delete("/api/students/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM students WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted successfully" });
  });
});

// UPDATE ATTENDANCE
app.put("/api/students/:id/attendance", (req, res) => {
  const id = req.params.id;
  const { attendance_status } = req.body;

  const sql = "UPDATE students SET attendance_status = ? WHERE id = ?";

  db.query(sql, [attendance_status, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Attendance updated successfully" });
  });
});
app.delete("/api/students/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM students WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted successfully" });
  });
});

/* ============================= */
/*         START SERVER          */
/* ============================= */

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});