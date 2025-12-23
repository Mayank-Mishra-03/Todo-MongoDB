import dotenv from 'dotenv';
dotenv.config();

import connectToDB from './db/index.js';
import app from './app.js';

connectToDB()
    .then(() => {
        app.listen(process.env.PORT || 4000, () => {
            console.log(`Listening on port number ${process.env.PORT}`);
        })

        app.on('error', (error) => {
            console.log("MongoDB connection error: ", error)
        })
    })

    .catch((error) => {
        console.log("MongoDB connection error: ", error)
    })