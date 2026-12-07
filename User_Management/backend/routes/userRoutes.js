const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get all Users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});


// Post new Users
router.post("/add", async (req, res) => {
  try {
    const { name, email, phone, address, latitude, longitude } = req.body;

     if (!name || !email || !phone || !address || latitude == null || longitude == null) {
      return res.status(400).json({ error: "All fields are required including location." });
    }

    const user = new User({
      name,
      email,
      phone,
      address,
      location: {
        type: "Point",
        coordinates: [longitude, latitude],
      },
    });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// Get nearBy user
router.get("/nearby", async (req, res) => {
  const { lat, lng, distance = 1000 } = req.query;
  try {
    const users = await User.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(distance),
        },
      },
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Error finding nearby users" });
  }
});


module.exports = router;
