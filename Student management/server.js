require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(express.json());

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