import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Resume from "../models/Resume.js";

// Generate Token
const generateToken = (userId) => {
    const token = jwt.sign({userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return token;
}

// Controller for user registration
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({ name, email, password: hashedPassword });
        const token = generateToken(newUser._id);
        newUser.password = undefined; // Hide password in response

        return res.status(201).json({ message: "User registered successfully.", token, user: newUser });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// Controller for user login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password." });
        }

        const token = generateToken(user._id);
        user.password = undefined; // Hide password in response

        return res.status(200).json({ message: "User logged in successfully.", token, user });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// Controller for fetching user profile
export const getUserById = async (req, res) => {
    try {
        const id = req.userId;

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        user.password = undefined; // Hide password in response

        return res.status(200).json({ message: "User profile fetched successfully.", user });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// Controller for getting user resume data
export const getUserResumes = async (req, res) => {
    try {
        const userId = req.userId;
        const resumes = await Resume.find({ userId });
        return res.status(200).json({ message: "Resumes fetched successfully.", resumes });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}