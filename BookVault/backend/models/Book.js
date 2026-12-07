const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: String,
  genre: String,
  rating: Number,
});

module.exports = mongoose.model("Book", bookSchema);
