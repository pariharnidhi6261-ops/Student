
// const express = require('express');
import express from 'express';

// const studentController = require('../controllers/studentController');

import  {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from '../controllers/studentController.js';

const router = express.Router();

router.post("/", createStudent);


router.get("/", getAllStudents);


router.get("/:id", getStudentById);


router.put("/:id", updateStudent);


router.delete("/:id", deleteStudent);

    
export default router;
 