// backend/routes/userRoutes.js
import express from 'express';
import axios from 'axios'
import { registerUser, adminLogin, submitContactForm } from '../controller/userController.js'
import { addStudent,loginUser, deleteStudent, getStudents, updateStudent,getStudent,getTotal } from '../controller/students.js';
const router = express.Router()

router.post('/register', registerUser);
router.post('/login',loginUser);
router.post('/adminlogin', adminLogin);
router.post('/contactus', submitContactForm);
router.post('/addstudent', addStudent);
router.get('/students',getStudents);
router.put('/updatestudent/:id',updateStudent);
router.delete('/deleteStudent/:id',deleteStudent);
router.get('/getstudent/:student_id', getStudent);

router.get('/gettotal',getTotal)

export default router
