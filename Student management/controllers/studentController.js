import mongoose from 'mongoose';
import Student from '../models/Student.js';
import { sendEmail } from '../utils/sendEmail.js';

// Create Student
// export const createStudent = async (req, res) => {
//     try {
//         const { name, email, phone, age, course } = req.body;

//         console.log(req.file);

//         const image = req.file ? req.file.path : "";
//         console.log(image);


//         const student = await Student.create({
//             name,
//             email,
//             phone,
//             age,
//             course,
//             image
//         });

//         res.status(201).json({
//             message: "Student created successfully",
//             student
//         });

//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         });
//     }
// };



export const createStudent = async (req, res) => {
    try {
        const { name, email, phone, age, course } = req.body;

        console.log("FILE:", req.file);
        console.log("IMAGE PATH:", req.file?.path);

        const image = req.file?.path || "";

        const student = await Student.create({
            name,
            email,
            phone,
            age,
            course,
            image
        });

        console.log("SAVED IMAGE:", student.image);

        // Send Welcome Email
        try {
            await sendEmail(
                email,
                'Welcome to Student Management System',
                `Hello ${name},

Your registration was successful!

Welcome to our Student Management System.

Thank you!`
            );

            console.log('Welcome email sent successfully');

        } catch (emailError) {
            console.log('Email sending failed:', emailError.message);
        }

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


//Get all students
export const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students fetched successfully",
            students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//Get student by ID
export const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await Student.findById(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student fetched successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 4. Update Student    
export const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const { name, email, phone, age, course } = req.body;

        if (!name || !email || !phone || !age || !course) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const updateData = { name, email, phone, age, course }


        const student = await Student.findByIdAndUpdate(
            id,
            { name, email, phone, age, course },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// 5. Delete Student
export const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};






