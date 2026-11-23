
const Student = require('../models/student');

// Create Student
createStudent = async (req, res) => {
    try {
        const { name, email, phone, age, course } = req.body;

        const student = await Student.create({
            name,
            email,
            phone,
            age,
            course
        });

        res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

getAllStudents = async (req, res) => {}

        

    
module.exports = {
    createStudent,
    getAllStudents
};

