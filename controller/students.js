

import Student from "../model/studentModel.js";
import generateToken from '../utils/generateToken.js';

export const addStudent=async(req,res)=>{

  const {batch,stream,student_id,name,contact,parent,parentcontact,address,totalFee,feepaid}=req.body;
  //console.log(batch, stream, student_id, contact, parentcontact,parent,address,totalFee);

 const studentExists = await Student.findOne({ student_id });
  if (studentExists) {
    res.status(400);
    throw new Error('Student already exists');
  }
  const student = await Student.create({batch,stream,student_id,name,contact,parent,parentcontact,address,totalFee,feepaid});
if (student) {
    res.json({
      message: 'Student data inserted successfully',
    });
  } else {
    res.status(400);
    throw new Error('Invalid student data');
  }


}

export const loginUser = async (req, res) => {
  const { student_id, password } = req.body;

  const user = await Student.findOne({ student_id });

  if (user && (await user.comparePassword(password))) {
    res.json({
      message: 'Login successful',
      token: generateToken(user._id), // JWT token
      user: { name: user.name, contact: user.contact, student_id: user.student_id }
    });
  } else {
    res.status(401);
    throw new Error('Invalid credentials');
  }
};

export const getStudents = async (req, res) => {
  try {
    const { batch, stream } = req.query;

    // Find all students matching batch and stream
    const students = await Student.find({ batch, stream });

    res.json(students); // returns an array
  } catch (error) {
    res.status(500).json({ message: "Error fetching students", error });
  }
};


// GET single student by student_id (route param)
export const getStudent = async (req, res) => {
  try {
    const { student_id } = req.params; // use params

    if (!student_id) {
      return res.status(400).json({ message: "student_id is required" });
    }

    const student = await Student.findOne({ student_id });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student); // return single object
  } catch (error) {
    res.status(500).json({ message: "Error fetching student", error });
  }
};




export const getTotal=async(req,res)=>{
  try {
    const students = await Student.find();
    const totalStudents = students.length;
    const totalFeePaid = students.reduce((sum, student) => {
      return sum + Number(student.feepaid || 0);
    }, 0);

    res.status(200).json({
      totalStudents,
      totalFeePaid,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
  
}



export const updateStudent = async (req, res) => {
  const studentId = req.params.id;
  const updateData = req.body;

  try {
    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // Update fields dynamically
    Object.keys(updateData).forEach((key) => {
      student[key] = updateData[key];
    });

    // Convert fees to numbers
    student.totalFee = Number(student.totalFee);
    student.feepaid = Number(student.feepaid);

    // Recalculate pending fee
    student.pendingfee = student.totalFee - student.feepaid;

    await student.save();

    return res.status(200).json({ message: 'Student updated successfully', student });
  } catch (err) {
    console.error('Error updating student:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};


export const deleteStudent = async (req, res) => {
  const studentId = req.params.id;
  try {
    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    await Student.deleteOne({ _id: studentId });
    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
