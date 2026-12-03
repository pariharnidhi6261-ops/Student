// const mongoose = require('mongoose');

import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ""
    }
});

const studentModel = mongoose.model('Student', studentSchema);

export default studentModel;