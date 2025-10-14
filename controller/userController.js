// backend/controllers/userController.js
import User from '../model/userModel.js';
import generateToken from '../utils/generateToken.js';
import nodemailer from 'nodemailer';

// @desc   Register new user
// @route  POST /api/user/register
// @access Public
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  // 1️⃣ Basic validation
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please provide all fields');
  }

  // 2️⃣ Check if user already exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  // 3️⃣ Create new user
  const user = await User.create({ name, email, password });

  // 4️⃣ Respond with token + user info
  if (user) {
    res.status(201).json({
      message: 'User registered successfully',
      token: generateToken(user._id), // JWT token
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
};





export const adminLogin = async (req, res) => {
  const { username, password } = req.body;
  //console.log(username, password);
  

  const user = await User.findOne({ username, password });
  // console.log(user);
  

  if (user) {
    res.json({
      message: 'Login successful',
      // JWT token
      // user: { name: user.username, email: user.password }
    });
  } else {
    res.status(401);
    throw new Error('Invalid credentials');
  }
};

// backend/Controllers/contactController.js
import axios from 'axios';

export const submitContactForm = async (req, res) => {
  const { name, email, message, token } = req.body;

  // 1️⃣ Verify reCAPTCHA
  try {
    const secret = process.env.RECAPTCHA_SECRET_KEY;
    const response = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${token}`
    );

    if (!response.data.success) {
      return res.status(400).json({ message: 'reCAPTCHA verification failed' });
    }
  } catch (err) {
    return res.status(500).json({ message: 'reCAPTCHA verification error' });
  }

  // 2️⃣ Configure Nodemailer
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER, // your Gmail (must allow app password)
      pass: process.env.EMAIL_PASS, // app password from Google account
    },
  });

  // 3️⃣ Email content
  const mailOptions = {
    from: process.env.EMAIL_USER,       // your verified email
    to: 'saladiasrithadevi@gmail.com',  // always deliver here
    replyTo: email,                     // user email (so you can reply directly)
    subject: `Contact Form Submission from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
  };

  // 4️⃣ Send email
  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error("Email sending error:", err);
    res.status(500).json({ message: 'Failed to send email', error: err.message });
  }
};