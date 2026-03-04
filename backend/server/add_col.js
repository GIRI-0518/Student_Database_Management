require("dotenv").config();
const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.query(
  "ALTER TABLE students ADD COLUMN attendance_status VARCHAR(20) DEFAULT 'Present'",
  (err) => {
    if (err && err.code !== 'ER_DUP_FIELDNAME') {
      console.error("Error adding column: ", err);
    } else {
      console.log("Column added or already exists.");
    }
    connection.end();
  }
);
