const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

dotenv.config();

const carRoutes = require("./routes/Routes");
const db = require("./db");

const app = express();
const port = process.env.PORT || 3000;
const uploadsDir = path.join(__dirname, "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

// Middleware
app.use(cors());
app.use(express.json());

// Routes (static images first so they are never shadowed by the router)
app.use("/api/cars/uploads", express.static(uploadsDir));
app.use("/api/cars", carRoutes);

// Check the database on startup
db.query("SELECT 1", (err) => {
  if (err) console.error("Could not connect to MySQL:", err.message);
  else console.log("MySQL Connected");
});

app.listen(port, () => console.log(`Server is running on port ${port}`));
