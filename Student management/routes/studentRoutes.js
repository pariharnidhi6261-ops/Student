
// // const express = require('express');
// import express from 'express';
// import * as studentController from '../controllers/studentController.js';
// import { upload } from '../middlewares/multer.middleware.js';
// // const studentController = require('../controllers/studentController');

// import  {
//     createStudent,
//     getAllStudents,
//     getStudentById,
//     updateStudent,
//     deleteStudent
// } from '../controllers/studentController.js';

// const router = express.Router();

// // create student with image
// router.post(
//     "/",
//     upload.single("image"),
//     studentController.createStudent
// );


// router.post("/", createStudent);


// router.get("/", getAllStudents);


// router.get("/:id", getStudentById);


// router.put("/:id", updateStudent);


// router.delete("/:id", deleteStudent);

    
// export default router;
 
import express from 'express';

import {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from '../controllers/studentController.js';

import { upload } from '../middlewares/multer.middleware.js';

const router = express.Router();

// Create student with image
router.post(
    "/",
    upload.single("image"),
    createStudent
);

// Get all students
router.get("/", getAllStudents);

// Get student by ID
router.get("/:id", getStudentById);

// Update student
router.put("/:id", updateStudent);

// Delete student
router.delete("/:id", deleteStudent);

export default router;