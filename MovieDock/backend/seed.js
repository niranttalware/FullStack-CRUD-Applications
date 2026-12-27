// Adds sample movies to the database: npm run db:seed
// Safe to run again: movies whose title already exists are left alone.
require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'Movies_Data';

const movies = [
    // 2024
    { name: 'Laapataa Ladies', year: 2024, desc: 'Two young brides are swapped by accident on a crowded train in rural India, and each finds a life she had not planned.' },
    { name: 'Dune: Part Two', year: 2024, desc: 'Paul Atreides joins the Fremen on Arrakis and fights the family that destroyed his own.' },
    { name: 'Inside Out 2', year: 2024, desc: 'Riley becomes a teenager, and Anxiety arrives at headquarters to take over the controls.' },
    { name: 'Kalki 2898 AD', year: 2024, desc: 'In a ruined future, a bounty hunter crosses paths with a mother whose unborn child could change the world.' },
    { name: 'Stree 2', year: 2024, desc: 'The town of Chanderi faces a new terror, a headless spirit who abducts women.' },
    { name: 'The Wild Robot', year: 2024, desc: 'A robot stranded on an island learns from its animals and raises an orphaned gosling.' },
    { name: 'Wicked', year: 2024, desc: 'Before Dorothy came to Oz, two very different students, Elphaba and Glinda, become unlikely friends.' },
    { name: 'Pushpa 2: The Rule', year: 2024, desc: 'Pushpa Raj expands his red sandalwood empire while a determined police officer closes in.' },
    // 2025
    { name: 'Chhaava', year: 2025, desc: 'Chhatrapati Sambhaji Maharaj leads the Marathas against the Mughal empire after his father\'s death.' },
    { name: 'Sinners', year: 2025, desc: 'Twin brothers open a juke joint in 1930s Mississippi, and their music draws something evil to the door.' },
    { name: 'F1', year: 2025, desc: 'A veteran driver returns to Formula One to help a struggling team and its talented young rookie.' },
    { name: 'Superman', year: 2025, desc: 'Clark Kent tries to do good in a divided world while Lex Luthor turns the public against him.' },
    { name: 'Saiyaara', year: 2025, desc: 'A hot-headed singer and a shy writer fall in love over a song, until illness tests them both.' },
    { name: 'KPop Demon Hunters', year: 2025, desc: 'A chart-topping girl group secretly protects its fans from demons, who now have a boy band of their own.' },
    { name: 'Zootopia 2', year: 2025, desc: 'Judy Hopps and Nick Wilde go undercover to solve a case that starts with a mysterious snake.' },
    { name: 'Avatar: Fire and Ash', year: 2025, desc: 'Still grieving, Jake and Neytiri\'s family meets the Ash People, a fierce Na\'vi clan.' },
];

async function seed() {
    await mongoose.connect(MONGO_URL, { dbName: DB_NAME });
    const collection = mongoose.connection.db.collection('movies');

    let added = 0;
    for (const movie of movies) {
        const result = await collection.updateOne(
            { name: movie.name },
            { $setOnInsert: movie },
            { upsert: true }
        );
        added += result.upsertedCount;
    }
    console.log(`Added ${added} movies, ${movies.length - added} already there`);
}

seed()
    .catch((err) => {
        console.error('Seeding failed', err.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
