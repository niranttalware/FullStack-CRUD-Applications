// Creates the cars_manag_system database and cars table from schema.sql.
// Usage: npm run db:init
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2");

const conn = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD,
  multipleStatements: true,
});

// Handshake failures are also emitted as an event; swallow it so the query callback reports once.
conn.on("error", () => {});

const sql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");

conn.query(sql, (err) => {
  if (err) {
    console.error("Database setup failed:", err.message);
    process.exitCode = 1;
  } else {
    console.log("Database and cars table are ready.");
  }
  conn.end();
});
