const User = require("../models/User.js");
const jwt = require("jsonwebtoken");

// Generate Token
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "60d"});
}

// @desc register new User
exports.register = async(req, res) => {
    try {
        console.log('Registration req.body:', req.body);
        console.log('Registration req.file:', req.file);
        
        const {name, email, password, role} = req.body;
        
        // Get avatar URL from uploaded file if present
        const avatar = req.file ? req.file.path : '';
        
        const userExists = await User.findOne({email})
        if (userExists) {
            return res.status(400).json({message: "User already exists"});
        }

        const user = await User.create({name, email, password, avatar, role})

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            role: user.role,
            token: generateToken(user._id),
            companyName: user.companyName || "",
            companyDescription: user.companyDescription || "",
            companyLogo: user.companyLogo || "",
            resume: user.resume || "",
        })
        
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

/// desc login User
exports.login = async(req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email})
        if(!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ message: "Invalid email or password"})
        }

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar || "",
            role: user.role,
            token: generateToken(user._id),
            companyName: user.companyName || "",
            companyDescription: user.companyDescription || "",
            companyLogo: user.companyLogo || "",
            resume: user.resume || "",
        })
        
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

exports.getMe = async(req, res) => {
    res.json(req.user)
}

exports.getUserProfile = async(req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user)
        
    } catch (error) {
        res.status(500).json({message:"Server error", error: error.message});
    }
}