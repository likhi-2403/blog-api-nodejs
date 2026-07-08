const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Temporary users array
const users = [];

// Register
const register = async (req, res) => {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: Date.now(),
        username,
        email,
        password: hashedPassword
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User Registered Successfully",
        data: {
            id: newUser.id,
            username,
            email
        }
    });

};

// Login
const login = async (req, res) => {

    const { email, password } = req.body;

    const user = users.find(u => u.email === email);

    if (!user) {

        return res.status(404).json({
            success: false,
            message: "User Not Found"
        });

    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {

        return res.status(401).json({
            success: false,
            message: "Invalid Password"
        });

    }

    const token = jwt.sign(

        {
            id: user.id,
            email: user.email
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "1h"
        }

    );

    res.json({

        success: true,
        message: "Login Successful",

        token

    });

};

module.exports = {

    register,
    login

};