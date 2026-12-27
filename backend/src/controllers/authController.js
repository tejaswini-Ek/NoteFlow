
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// Register User
const registerUser = async (req, res) => {
    try {
        // 1. Get data from request body
        const { name, email, password } = req.body;
        const normalizedEmail = email?.trim().toLowerCase();

        // 2. Validate input
        if (!name || !normalizedEmail || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 3. Check if user already exists
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        // 4. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 5. Create new user
        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword
        });

        // 6. Send response
        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

const loginUser = async (req, res) => {
    try {
        // 1. Get email and password
       const { email, password } = req.body;

const normalizedEmail = email?.trim().toLowerCase();

        // 2. Validate input
      if ( !normalizedEmail || !password) {
    return res.status(400).json({
        message: "All fields are required"
    });
}

if (password.length < 8) {
    return res.status(400).json({
        message: "Password must be at least 8 characters"
    });
}

        // 3. Find user
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // 4. Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // 5. Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 6. Send response
        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { registerUser, loginUser };
