require('dotenv').config()
const axios = require("axios")
const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const cors = require('cors')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const app = express()

// ================== MIDDLEWARE ==================
app.use(cors())
app.use(express.json())

// Create uploads folder automatically if not exists
if (!fs.existsSync('./uploads')) {
    fs.mkdirSync('./uploads')
}

app.use('/uploads', express.static('uploads'))

// ================== MONGODB CONNECTION ==================
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch((err) => {
        console.log("❌ MongoDB Connection Failed")
        console.log(err.message)
    })

// ================== USER SCHEMA ==================
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    age: Number,
    location: String,
    qualification: String,
    university: String,
    passingYear: String,
    skills: [String],
    resume: String
}, { timestamps: true })

const User = mongoose.model('User', userSchema)

// ================== MULTER CONFIG ==================
const storage = multer.diskStorage({
    destination: './uploads',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname))
    }
})

const upload = multer({ storage })

// ================== REGISTER ==================
app.post('/api/register', upload.single('resume'), async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            age,
            location,
            qualification,
            university,
            passingYear,
            skills
        } = req.body

        // Check existing user
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            age,
            location,
            qualification,
            university,
            passingYear,
            skills: skills ? JSON.parse(skills) : [],
            resume: req.file ? req.file.filename : null
        })

        await newUser.save()

        // Generate Token
        const token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.status(201).json({
            message: "Registration Successful",
            token,
            name: newUser.name
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server Error" })
    }
})

// ================== LOGIN ==================
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Invalid Email or Password" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Email or Password" })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.json({
            message: "Login Successful",
            token,
            name: user.name
        })

    } catch (error) {
        res.status(500).json({ message: "Server Error" })
    }
})
// GET PROFILE
app.get('/api/profile', async (req, res) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decoded.id).select("-password")
        res.json(user)
    } catch (error) {
        res.status(401).json({ message: "Unauthorized" })
    }
})

// UPDATE PROFILE
app.put('/api/profile', async (req, res) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const updatedUser = await User.findByIdAndUpdate(
            decoded.id,
            { $set: req.body },
            { new: true }
        ).select("-password")
        res.json(updatedUser)
    } catch (error) {
        res.status(500).json({ message: "Error updating profile" })
    }
})
// ================== ML PREDICT ROUTE ==================
app.post('/api/predict', async (req, res) => {
    try {
        const { skills } = req.body

        if (!skills || skills.length === 0) {
            return res.status(400).json({ message: "Skills are required" })
        }

        // Send skills to FastAPI ML server (port 8000)
        const mlResponse = await axios.post(
            "http://127.0.0.1:8000/predict",
            { skills }
        )

        res.json(mlResponse.data)

    } catch (error) {
        console.log("ML Server Error:", error.message)
        res.status(500).json({ message: "ML Server Error" })
    }
})

// ================== START SERVER ==================
app.listen(process.env.PORT, () => {
    console.log(`🚀 Server running on port ${process.env.PORT}`)
})
//python -m uvicorn main:app --reload --port 8000