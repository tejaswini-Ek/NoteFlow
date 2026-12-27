
const Note = require("../models/Note");

// Create Note
const createNote = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        const note = await Note.create({
            title,
            description,
            user: req.user.userId
        });

        return res.status(201).json({
            message: "Note created successfully",
            note
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user.userId
        });

        return res.status(200).json({
            notes
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



const getNoteById = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        return res.status(200).json({
            note
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



const updateNote = async (req, res) => {
    try {
        const { title, description } = req.body;

        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.userId
            },
            {
                title,
                description
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        return res.status(200).json({
            message: "Note updated successfully",
            note
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



const deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        return res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
};
