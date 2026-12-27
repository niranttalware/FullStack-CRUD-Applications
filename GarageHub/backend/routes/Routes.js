const express = require("express");
const multer = require("multer");
const path = require("path");
const db = require("../db");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image files are allowed"));
  },
});

const fail = (res, message, err) => {
  console.error(message, err.message);
  res.status(500).send({ message });
};

const carValues = (body) => {
  const { Comp_Name, Car_Name, Color, City, State, ZipCode, isAgree, ImageUrl } = body;
  return [Comp_Name, Car_Name, Color, City, State, ZipCode, isAgree ? 1 : 0, ImageUrl];
};

// Upload image
router.post("/uploads", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).send({ message: "No file uploaded" });
  const base = `${req.protocol}://${req.get("host")}`;
  res.json({ ImageUrl: `${base}/api/cars/uploads/${req.file.filename}` });
});

// Create car
router.post("/", (req, res) => {
  if (!req.body.Comp_Name || !req.body.Car_Name) {
    return res.status(400).send({ message: "Comp_Name and Car_Name are required" });
  }
  const query =
    "INSERT INTO cars (Comp_Name, Car_Name, Color, City, State, ZipCode, isAgree, ImageUrl) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
  db.query(query, carValues(req.body), (err, results) => {
    if (err) return fail(res, "Error inserting car data", err);
    res.status(201).send({ message: "Car added successfully", Car_Id: results.insertId });
  });
});

// Get all cars
router.get("/", (req, res) => {
  db.query("SELECT * FROM cars", (err, results) => {
    if (err) return fail(res, "Error fetching cars data", err);
    res.json(results);
  });
});

// Get car by ID
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM cars WHERE Car_Id = ?", [req.params.id], (err, results) => {
    if (err) return fail(res, "Error fetching car data", err);
    if (results.length === 0) return res.status(404).send({ message: "Car not found" });
    res.json(results[0]);
  });
});

// Update car
router.put("/:id", (req, res) => {
  const query =
    "UPDATE cars SET Comp_Name = ?, Car_Name = ?, Color = ?, City = ?, State = ?, ZipCode = ?, isAgree = ?, ImageUrl = ? WHERE Car_Id = ?";
  db.query(query, [...carValues(req.body), req.params.id], (err, results) => {
    if (err) return fail(res, "Error updating car data", err);
    if (results.affectedRows === 0) return res.status(404).send({ message: "Car not found" });
    res.send({ message: "Car updated successfully" });
  });
});

// Delete car
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM cars WHERE Car_Id = ?", [req.params.id], (err, results) => {
    if (err) return fail(res, "Error deleting car", err);
    if (results.affectedRows === 0) return res.status(404).send({ message: "Car not found" });
    res.send({ message: "Car deleted successfully" });
  });
});

// Upload / multer errors
router.use((err, req, res, next) => {
  res.status(400).send({ message: err.message });
});

module.exports = router;
