
const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema(
    {
        name: String,
        year: Number,
        desc: String,
        isDeleted: { type: Boolean, default: false },
    }
)

const Movies = mongoose.model("movies", MovieSchema);
module.exports = Movies;