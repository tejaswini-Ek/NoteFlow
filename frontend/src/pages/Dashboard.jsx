
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
    getNotes,
    createNote,
    updateNote,
    deleteNote
} from "../services/noteService";

import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";

function Dashboard() {
    const location = useLocation();

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        description: ""
    });

    const [editId, setEditId] = useState(null);

    // Search, filter and sort states
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [sort, setSort] = useState("newest");

    const { user } = useAuth();

    // Fetch notes
    const fetchNotes = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getNotes();
            setNotes(data.notes || data);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch notes"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    // Handle form changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Edit note
    const handleEdit = (note) => {
        setEditId(note._id);

        setFormData({
            title: note.title,
            description: note.description || ""
        });

        setError("");
        setSuccess("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Handle editing from Note Details page
    useEffect(() => {
        const editNoteId = location.state?.editNoteId;

        if (!editNoteId || loading) return;

        const selectedNote = notes.find(
            (note) => note._id === editNoteId
        );

        if (selectedNote) {
            handleEdit(selectedNote);

            window.history.replaceState({}, document.title);
        }
    }, [location.state, notes, loading]);

    // Create or update note
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (saving) return;

        if (!formData.title.trim()) {
            setError("Note title cannot be empty.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const noteData = {
                title: formData.title.trim(),
                description: formData.description.trim()
            };

            if (editId) {
                const data = await updateNote(editId, noteData);
                const updatedNote = data.note || data;

                setNotes((prevNotes) =>
                    prevNotes.map((note) =>
                        note._id === editId ? updatedNote : note
                    )
                );

                setSuccess("Note updated successfully!");
                setEditId(null);

            } else {
                const data = await createNote(noteData);
                const newNote = data.note || data;

                setNotes((prevNotes) => [newNote, ...prevNotes]);

                setSuccess("Note created successfully!");
            }

            setFormData({
                title: "",
                description: ""
            });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Operation failed. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Cancel editing
    const handleCancel = () => {
        setEditId(null);

        setFormData({
            title: "",
            description: ""
        });

        setError("");
        setSuccess("");
    };

    // Delete note
    const handleDelete = async (id) => {
        if (deletingId) return;

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);
            setError("");
            setSuccess("");

            await deleteNote(id);

            setNotes((prevNotes) =>
                prevNotes.filter((note) => note._id !== id)
            );

            if (editId === id) {
                handleCancel();
            }

            setSuccess("Note deleted successfully!");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete note."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // Search and filter notes
    const filteredNotes = notes.filter((note) => {

        const matchesSearch =
            note.title.toLowerCase().includes(search.toLowerCase()) ||
            (note.description || "")
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesFilter =
            filter === "all" ||
            (filter === "with-description" &&
                Boolean(note.description?.trim())) ||
            (filter === "without-description" &&
                !note.description?.trim());

        return matchesSearch && matchesFilter;
    });

    // Sort notes
    const sortedNotes = [...filteredNotes].sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();

        return sort === "newest"
            ? dateB - dateA
            : dateA - dateB;
    });

    return (
        <div>
            <Navbar />

            <main className="dashboard-container">

                <h1>My Notes</h1>

                <p>Welcome, {user?.name}!</p>

                {/* Create/Edit Form */}
                <section className="note-form">

                    <h2>
                        {editId ? "Edit Note" : "Create New Note"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter note title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Enter note description"
                            value={formData.description}
                            onChange={handleChange}
                        />

                        <button
                            type="submit"
                            disabled={saving}
                        >
                            {saving
                                ? "Please wait..."
                                : editId
                                    ? "Update Note"
                                    : "Create Note"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={saving}
                            >
                                Cancel
                            </button>
                        )}

                    </form>
                </section>

                {success && (
                    <p className="success-message">{success}</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {/* Search, Filter and Sort */}
                <section className="notes-section">

                    <h2>Your Notes ({notes.length})</h2>

                    <div className="notes-controls">

                        <input
                            type="text"
                            placeholder="Search notes..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="all">All Notes</option>
                            <option value="with-description">
                                With Description
                            </option>
                            <option value="without-description">
                                Without Description
                            </option>
                        </select>

                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>

                    </div>

                    {loading && <p>Loading notes...</p>}

                    {!loading && sortedNotes.length === 0 && (
                        <p>No matching notes found.</p>
                    )}

                    <div className="notes-grid">

                        {sortedNotes.map((note) => (
                            <NoteCard
                                key={note._id}
                                note={note}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                deleting={deletingId === note._id}
                            />
                        ))}

                    </div>

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
