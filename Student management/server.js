import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import studentRoutes from './routes/studentRoutes.js';

dotenv.config();

const app = express();

// middleware
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);


app.get('/', (req, res) => {
    res.send('student management system');
});



mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');


        app.listen(3000, () => {
            console.log('server is running on port 3000');
        });
    })

    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });