require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Movies = require('./models/movies.model.js'); 

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'Movies_Data';

const app = express();
app.use(express.json());
app.use(cors());


async function connectDB() {
    await mongoose.connect(MONGO_URL, {
        dbName: DB_NAME
    });
    console.log("Connected to MongoDB");
}
connectDB().catch((err) => console.error('Database connection failed', err));

// to get the message on browser
app.get('/', (req, res) => {
    res.send("Hello from Node JS API Server");
});

// to post the record of data in JSON format 
app.post('/movies', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        const movie = await db.collection('movies').insertOne(req.body); 
        res.status(200).json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// to get the record of all posted data in JSON format
app.get('/movies', async (req, res) => {
    try {
        const db = mongoose.connection.db;
        const movies = await db.collection('movies').find({}).toArray();
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// to get the record by ID 
app.get('/movies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const db = mongoose.connection.db;
        const movie = await db.collection('movies').findOne({ _id: new mongoose.Types.ObjectId(id) }); 
        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.status(200).json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// to update the record using ID 
app.put('/movies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const db = mongoose.connection.db;
        const updatedMovie = await db.collection('movies').findOneAndUpdate(
            { _id: new mongoose.Types.ObjectId(id) },
            { $set: req.body },
            { returnDocument: 'after' } 
        );

        if (!updatedMovie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.status(200).json(updatedMovie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// to delete the record using ID 
// to soft delete the record using ID
app.delete('/movies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const db = mongoose.connection.db;
        
        // Update the movie's isDeleted flag to true
        const result = await db.collection('movies').findOneAndUpdate(
            { _id: new mongoose.Types.ObjectId(id) },
            { $set: { isDeleted: true } },
            { returnDocument: 'after' } // Return the updated document
        );

        // Check if the movie was found and updated
        if (!result) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.status(200).json({ message: "Movie soft deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
