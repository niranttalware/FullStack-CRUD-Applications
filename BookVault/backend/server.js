const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const bookRoutes = require("./routes/books");

dotenv.config();
const app = express();

// Middleware 
app.use(cors());
app.use(express.json());

// Routes
app.use("/books", bookRoutes);

// MongoDB
mongoose
  .connect(process.env.MongoURL)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () =>
  console.log(`Server is running on port ${process.env.PORT}`)
);
