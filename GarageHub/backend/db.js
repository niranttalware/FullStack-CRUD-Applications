const mysql = require("mysql2");

// A pool reconnects automatically if MySQL drops the connection.
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "cars_manag_system",
  connectionLimit: 10,
});

module.exports = pool;
