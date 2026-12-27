// Express + Mongoose. Adjust the User import path to match your project.
const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const User = require("../models/User");

const router = express.Router();
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex");

const sendResetEmail = async (to, link) => {
    // Without email settings (local testing only), print the link instead
    if (!process.env.EMAIL_USER && process.env.NODE_ENV !== "production") {
        console.log("Password reset link:", link);
        return;
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to,
        subject: "Reset your Notes App password",
        text: `Reset your password using this link (valid for 15 minutes):\n${link}`
    });
};

router.post("/forgot-password", async (req, res) => {
    try {
        const { email } = req.body;

        if (typeof email !== "string" || !email.trim()) {
            return res.status(400).json({ message: "Email is required." });
        }

       const user = await User.findOne({
    email: email.trim().toLowerCase()
});

        if (user) {
            const token = crypto.randomBytes(32).toString("hex");

            await User.updateOne(
                { _id: user._id },
                {
                    resetPasswordToken: hash(token),
                    resetPasswordExpires: Date.now() + 15 * 60 * 1000
                }
            );

            const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

            // Not awaited, so the response is the same whether or not the account exists
            sendResetEmail(user.email, `${clientUrl}/reset-password/${token}`)
                .catch((error) => console.error("Reset email failed:", error.message));
        }

        res.json({ message: "If that email is registered, a reset link has been sent." });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong." });
    }
});

router.post("/reset-password/:token", async (req, res) => {
    try {
        const { password } = req.body;

        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Checks and uses the token in one step, so each link works only once.
        // updateOne-style queries skip pre("save") hooks, so no double hashing.
        const user = await User.findOneAndUpdate(
            {
                resetPasswordToken: hash(req.params.token),
                resetPasswordExpires: { $gt: Date.now() }
            },
            {
                $set: { password: hashedPassword },
                $unset: { resetPasswordToken: 1, resetPasswordExpires: 1 }
            }
        );

        if (!user) {
            return res.status(400).json({ message: "This reset link is invalid or has expired." });
        }

        res.json({ message: "Password changed. You can now log in." });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong." });
    }
});

module.exports = router;