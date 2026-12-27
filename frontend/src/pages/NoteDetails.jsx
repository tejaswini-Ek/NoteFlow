
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    getNoteById,
    deleteNote
} from "../services/noteService";

import Navbar from "../components/Navbar";

function NoteDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch individual note
    useEffect(() => {
        const fetchNote = async () => {
            try {
                setLoading(true);

                const data = await getNoteById(id);

                setNote(data.note || data);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to fetch note"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchNote();
    }, [id]);

    // Delete note
    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) return;

        try {
            await deleteNote(id);
            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete note"
            );
        }
    };

    return (
        <div>
            <Navbar />

            <main className="note-details-container">

                <button
                    className="back-button"
                    onClick={() => navigate("/dashboard")}
                >
                    Back to Dashboard
                </button>

                {loading && <p>Loading note...</p>}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && note && (
                    <div className="note-details-card">

                        <h1>{note.title}</h1>

                        <p className="note-description">
                            {note.description ||
                                "No description available."}
                        </p>

                        <div className="note-metadata">

                            <p>
                                Created: {
                                    note.createdAt
                                        ? new Date(note.createdAt)
                                            .toLocaleString()
                                        : "Not available"
                                }
                            </p>

                            <p>
                                Last Updated: {
                                    note.updatedAt
                                        ? new Date(note.updatedAt)
                                            .toLocaleString()
                                        : "Not available"
                                }
                            </p>

                        </div>

                        <div className="note-details-actions">

                            <button
                                onClick={() => navigate("/dashboard", {
                                    state: { editNoteId: note._id }
                                })}
                            >
                                Edit Note
                            </button>

                            <button
                                className="delete-button"
                                onClick={handleDelete}
                            >
                                Delete Note
                            </button>

                        </div>

                    </div>
                )}

            </main>
        </div>
    );
}

export default NoteDetails;
